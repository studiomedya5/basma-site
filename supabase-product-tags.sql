-- ============================================================
-- Tags produits : un produit peut apparaître dans plusieurs collections.
-- La catégorie principale (products.category) reste inchangée ;
-- products.tags contient les collections SUPPLÉMENTAIRES
-- (libellés exacts, ex. {"Hiver 2027","Trend 2027"}).
-- À exécuter dans Supabase > SQL Editor (une seule fois, sans risque si relancé).
-- Les RLS existantes de products s'appliquent (anon lit, authenticated écrit).
-- ============================================================

alter table public.products
  add column if not exists tags text[] not null default '{}';

-- Index pour filtrer vite « produits d'une collection » (category OU tags)
create index if not exists products_tags_gin on public.products using gin (tags);
