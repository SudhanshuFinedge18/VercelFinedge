
revoke execute on function public.has_role(uuid, app_role) from public, anon;
revoke execute on function public.has_any_admin_role(uuid) from public, anon;
grant execute on function public.has_role(uuid, app_role) to authenticated;
grant execute on function public.has_any_admin_role(uuid) to authenticated;
