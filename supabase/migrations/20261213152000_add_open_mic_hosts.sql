CREATE TABLE IF NOT EXISTS public.open_mic_hosts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  open_mic_id uuid NOT NULL REFERENCES public.open_mics(id) ON DELETE CASCADE,
  komika_id uuid NOT NULL REFERENCES public.komika(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT open_mic_hosts_unique_member UNIQUE (open_mic_id, komika_id)
);

CREATE INDEX IF NOT EXISTS idx_open_mic_hosts_komika
  ON public.open_mic_hosts (komika_id, created_at DESC);

ALTER TABLE public.open_mic_hosts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_published_open_mic_hosts"
  ON public.open_mic_hosts FOR SELECT TO anon, authenticated
  USING (EXISTS (
    SELECT 1 FROM public.open_mics
    WHERE open_mics.id = open_mic_hosts.open_mic_id
      AND open_mics.published = true
  ));
CREATE POLICY "member_read_own_open_mic_hosts"
  ON public.open_mic_hosts FOR SELECT TO authenticated
  USING (public.member_owns_komika(komika_id));
CREATE POLICY "open_mic_admin_manage_open_mic_hosts"
  ON public.open_mic_hosts FOR ALL TO authenticated
  USING (public.jwt_has_role('admin') OR public.jwt_has_role('open_mic_admin'))
  WITH CHECK (public.jwt_has_role('admin') OR public.jwt_has_role('open_mic_admin'));

REVOKE ALL ON public.open_mic_hosts FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.open_mic_hosts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.open_mic_hosts TO authenticated;
