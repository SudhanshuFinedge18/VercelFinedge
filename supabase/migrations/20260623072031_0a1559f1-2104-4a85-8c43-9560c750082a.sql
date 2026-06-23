-- 1. Table
CREATE TABLE public.global_variables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  label text NOT NULL,
  value text,
  value_type text NOT NULL DEFAULT 'string' CHECK (value_type IN ('string','number','url','email','phone','text')),
  display_format text,
  description text,
  category text NOT NULL DEFAULT 'general',
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX global_variables_category_idx ON public.global_variables(category);

-- 2. Grants — public read for site rendering, full for service role,
--    edit permissions managed via RLS for authenticated.
GRANT SELECT ON public.global_variables TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.global_variables TO authenticated;
GRANT ALL ON public.global_variables TO service_role;

-- 3. RLS
ALTER TABLE public.global_variables ENABLE ROW LEVEL SECURITY;

-- Anyone can read
CREATE POLICY "global_variables public read"
  ON public.global_variables FOR SELECT
  USING (true);

-- Admins: full CRUD
CREATE POLICY "admins insert global_variables"
  ON public.global_variables FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "admins delete global_variables"
  ON public.global_variables FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Admins + editors can update values
CREATE POLICY "admins or editors update global_variables"
  ON public.global_variables FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'))
  WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));

-- 4. updated_at trigger
CREATE OR REPLACE FUNCTION public.touch_global_variables_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  IF auth.uid() IS NOT NULL THEN
    NEW.updated_by = auth.uid();
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_global_variables_touch
  BEFORE UPDATE ON public.global_variables
  FOR EACH ROW EXECUTE FUNCTION public.touch_global_variables_updated_at();

-- 5. Audit trigger — captures create/update/delete with before/after
CREATE OR REPLACE FUNCTION public.audit_global_variables_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor uuid := auth.uid();
  v_action text;
  v_entity_id text;
  v_before jsonb;
  v_after jsonb;
  v_dupe int;
BEGIN
  IF (tg_op = 'INSERT') THEN
    v_action := 'global_variable.create';
    v_entity_id := NEW.key;
    v_before := NULL;
    v_after := to_jsonb(NEW);
  ELSIF (tg_op = 'DELETE') THEN
    v_action := 'global_variable.delete';
    v_entity_id := OLD.key;
    v_before := to_jsonb(OLD);
    v_after := NULL;
  ELSE
    v_action := 'global_variable.update';
    v_entity_id := NEW.key;
    v_before := jsonb_build_object(
      'value', OLD.value, 'label', OLD.label, 'display_format', OLD.display_format,
      'value_type', OLD.value_type, 'category', OLD.category, 'description', OLD.description
    );
    v_after := jsonb_build_object(
      'value', NEW.value, 'label', NEW.label, 'display_format', NEW.display_format,
      'value_type', NEW.value_type, 'category', NEW.category, 'description', NEW.description
    );
    -- Skip log if nothing meaningful changed
    IF v_before = v_after THEN
      RETURN NEW;
    END IF;
  END IF;

  SELECT count(*) INTO v_dupe
  FROM public.audit_log
  WHERE action = v_action
    AND entity_id = v_entity_id
    AND coalesce(actor_id::text,'') = coalesce(v_actor::text,'')
    AND occurred_at > now() - interval '3 seconds';

  IF v_dupe = 0 THEN
    INSERT INTO public.audit_log(actor_id, action, entity_type, entity_id, before, after, notes)
    VALUES (v_actor, v_action, 'global_variables', v_entity_id, v_before, v_after,
            CASE WHEN v_actor IS NULL THEN 'system or direct sql' ELSE 'trigger' END);
  END IF;

  RETURN COALESCE(NEW, OLD);
END;
$$;

CREATE TRIGGER trg_global_variables_audit
  AFTER INSERT OR UPDATE OR DELETE ON public.global_variables
  FOR EACH ROW EXECUTE FUNCTION public.audit_global_variables_change();

-- 6. Seed data — homepage stats + reserved future keys
INSERT INTO public.global_variables (key, label, value, value_type, display_format, description, category) VALUES
  ('aum_total',              'Assets Under Management',          '1600',  'number', '{value} Cr+', 'Total AUM in INR crores',                 'stats'),
  ('clients_total',          'Clients Investing With Purpose',   '21000', 'number', '{value}+',    'Total active clients',                    'stats'),
  ('cities_total',           'Cities with Our Clients',          '1800',  'number', '{value}+',    'Number of Indian cities where clients reside', 'stats'),
  ('google_reviews_total',   'Google Reviews',                   '2000',  'number', '{value}+',    'Total Google reviews',                    'stats'),
  ('countries_served',       'Countries Served',                 '90',    'number', '{value}+',    'NRI countries served',                    'stats'),
  ('active_sips',            'Active SIPs',                      NULL,    'number', '{value}+',    'Count of currently active SIPs',          'stats'),
  ('monthly_sip_throughput', 'Monthly SIP Throughput',           NULL,    'number', '₹{value} Cr', 'Monthly SIP inflow in INR crores',        'stats'),
  ('google_rating',          'Google Rating',                    '4.7',   'number', '{value} / 5', 'Average Google rating',                   'stats'),
  ('media_mentions',         'Media Mentions',                   NULL,    'number', '{value}+',    'Count of press/media mentions',           'stats'),
  ('app_store_link',         'App Store Link',                   NULL,    'url',    NULL,          'iOS App Store URL for the FinEdge app',   'links'),
  ('play_store_link',        'Play Store Link',                  NULL,    'url',    NULL,          'Google Play Store URL for the FinEdge app','links'),
  ('contact_phone',          'Contact Phone',                    '+91-124-6619500', 'phone', NULL, 'Primary contact phone number',            'contact'),
  ('contact_email',          'Contact Email',                    'info@finedge.in', 'email', NULL, 'Primary contact email',                   'contact'),
  ('office_address',         'Office Address',                   'Plot no. 14, 3rd Floor, Sector – 44, Gurugram, Haryana 122003, India', 'text', NULL, 'Registered office address', 'contact');
