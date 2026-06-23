
-- Trigger function: capture every change to user_roles in audit_log.
-- Dedupes against rows the server function already wrote in the same second.
create or replace function public.audit_user_roles_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_actor uuid := auth.uid();
  v_action text;
  v_entity_id text;
  v_before jsonb;
  v_after jsonb;
  v_dupe int;
begin
  if (tg_op = 'INSERT') then
    v_action := 'role.grant';
    v_entity_id := new.user_id::text;
    v_before := null;
    v_after := jsonb_build_object('role', new.role);
  elsif (tg_op = 'DELETE') then
    v_action := 'role.revoke';
    v_entity_id := old.user_id::text;
    v_before := jsonb_build_object('role', old.role);
    v_after := null;
  else
    v_action := 'role.update';
    v_entity_id := new.user_id::text;
    v_before := jsonb_build_object('role', old.role);
    v_after := jsonb_build_object('role', new.role);
  end if;

  -- Dedup: if the server function just wrote the same logical event in the
  -- last 3 seconds, skip the trigger row.
  select count(*) into v_dupe
  from public.audit_log
  where action = v_action
    and entity_id = v_entity_id
    and coalesce(actor_id::text,'') = coalesce(v_actor::text,'')
    and occurred_at > now() - interval '3 seconds';

  if v_dupe = 0 then
    insert into public.audit_log(actor_id, action, entity_type, entity_id, before, after, notes)
    values (v_actor, v_action, 'user_roles', v_entity_id, v_before, v_after,
            case when v_actor is null then 'system or direct sql' else 'trigger' end);
  end if;

  return coalesce(new, old);
end;
$$;

drop trigger if exists trg_audit_user_roles_ins on public.user_roles;
drop trigger if exists trg_audit_user_roles_del on public.user_roles;
drop trigger if exists trg_audit_user_roles_upd on public.user_roles;

create trigger trg_audit_user_roles_ins
  after insert on public.user_roles
  for each row execute function public.audit_user_roles_change();

create trigger trg_audit_user_roles_del
  after delete on public.user_roles
  for each row execute function public.audit_user_roles_change();

create trigger trg_audit_user_roles_upd
  after update on public.user_roles
  for each row execute function public.audit_user_roles_change();
