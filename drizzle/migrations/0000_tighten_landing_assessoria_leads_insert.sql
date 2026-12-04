DROP POLICY IF EXISTS "Public can insert landing assessoria leads" ON public.landing_assessoria_leads;
CREATE POLICY "Public can insert landing assessoria leads" ON public.landing_assessoria_leads
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(nome) BETWEEN 1 AND 200
  AND length(email) BETWEEN 4 AND 320
  AND length(whatsapp) BETWEEN 1 AND 40
  AND length(segmento) BETWEEN 1 AND 200
  AND (empresa IS NULL OR length(empresa) <= 200)
  AND (faturamento IS NULL OR length(faturamento) <= 200)
  AND (origem_url IS NULL OR length(origem_url) < 2048)
);