// A&H runtime settings.
//
// Everything in this file is public: it is sent to every visitor's browser.
// The Supabase anon key is meant to be public; the database rules decide what
// it is allowed to do, so never put the service_role key here.
//
// 1. Create a project on supabase.com
// 2. Project Settings -> API: copy "Project URL" and the "anon public" key
// 3. Paste them below, between the quotes, then save this file and upload it
//    with the rest of the site.
window.AH_CONFIG = {
    supabaseUrl: 'https://sekrrjharqfqomchzksx.supabase.co/rest/v1/',
    supabaseAnonKey: 'sb_publishable_sFrt3QP3EQY07OZodUd8aA_tumSD1fn',
    whatsappNumber: '201554966976',
};
