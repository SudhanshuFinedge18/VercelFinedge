-- Add new global variables for trust metrics, contact-phone variants, and social URLs.
-- Existing keys (aum_total, clients_total, cities_total, countries_served, google_rating,
-- google_reviews_total, contact_phone, contact_email, office_address, app_store_link,
-- play_store_link) are reused and left untouched.

INSERT INTO public.global_variables (key, label, value, value_type, display_format, description, category)
VALUES
  ('goals_under_management',     'Goals Under Management',        '45000', 'number', '₹{value} Cr+', 'Total value of goals planned through FinEdge.', 'stats'),
  ('retirement_goals_total',     'Retirement Goals',              '8200',  'number', '{value}+',     'Number of retirement goals being planned.', 'stats'),
  ('child_education_goals_total','Child Education Goals',         '10200', 'number', '{value}+',     'Number of child-education goals being planned.', 'stats'),
  ('contact_phone_tel',          'Contact Phone (tel: link)',     '+911246619500', 'phone', NULL, 'E.164 phone number used in tel: links.', 'contact'),
  ('contact_phone_display_short','Contact Phone (short display)', '0124-6619500',  'phone', NULL, 'Short phone format used inline in copy.', 'contact'),
  ('linkedin_url',  'LinkedIn URL',  'https://www.linkedin.com/company/finedge-official/',          'url', NULL, 'Official LinkedIn page.', 'links'),
  ('instagram_url', 'Instagram URL', 'https://www.instagram.com/finedge_official/',                 'url', NULL, 'Official Instagram profile.', 'links'),
  ('youtube_url',   'YouTube URL',   'https://www.youtube.com/channel/UCMckWMenhy2YDvaT3r8Le9A',    'url', NULL, 'Official YouTube channel.', 'links'),
  ('twitter_url',   'X / Twitter URL','https://x.com/FinEdgeOfficial',                              'url', NULL, 'Official X (Twitter) profile.', 'links'),
  ('facebook_url',  'Facebook URL',  'https://www.facebook.com/FinEdgeOfficial/',                   'url', NULL, 'Official Facebook page.', 'links')
ON CONFLICT (key) DO NOTHING;

-- Normalise google_rating display: store raw 4.7 so JSON-LD and "4.7 ★" can use it directly.
UPDATE public.global_variables SET display_format = NULL WHERE key = 'google_rating';