create table public.houses (room text primary key, data jsonb not null);
alter table public.houses enable row level security; -- ไม่มี policy = อ่าน/เขียนตารางตรง ๆ ไม่ได้

create function public.get_house(p_room text) returns jsonb
language sql security definer set search_path = '' as
$$ select data from public.houses where room = p_room $$;

create function public.set_house(p_room text, p_data jsonb) returns void
language sql security definer set search_path = '' as
$$ insert into public.houses (room, data)
   select p_room, p_data where length(p_room) between 6 and 40 and length(p_data::text) < 2000
   on conflict (room) do update set data = excluded.data $$;

grant execute on function public.get_house(text), public.set_house(text, jsonb) to anon;
