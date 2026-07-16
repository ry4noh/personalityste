do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'survey_leads'
      and column_name = 'productivity_style'
  ) then
    alter table public.survey_leads
      rename column productivity_style to result_style;
  end if;
end $$;
