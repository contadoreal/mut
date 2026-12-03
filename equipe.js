// Área da equipe MUT. A chave abaixo é a chave pública (anon) do Supabase: ela só abre o que as regras
// do banco permitem, e o banco só libera dados para quem entrou com e-mail e senha.
const MUT_SUPABASE_URL = "https://xlhyjiakramnhaqrrhxm.supabase.co";
const MUT_SUPABASE_KEY = "sb_publishable_h7fppIa3oCb18YKjIRi-6A_PQR-wdbl";
function mutClient(){
  return supabase.createClient(MUT_SUPABASE_URL, MUT_SUPABASE_KEY, { auth: { persistSession: true, storageKey: "mut-equipe" } });
}
