/* A MODIFIER UNE SEULE FOIS : votre serveur Supabase + l'adresse publique de ce site.
   La cle 'anon' (ou 'publishable') est PUBLIQUE par nature : la protection vient des comptes
   et des regles de la base. Ne mettez JAMAIS ici la cle service_role. */
window.FCN_WEB={
  url:"https://ltrxlnbgtkpxklmfeace.supabase.co",
  anon:"sb_publishable_fIkl1wPHtt60CGfGg0jjuA_A9-URcGU",
  site:"https://bahize1.github.io/suivi/",
  /* Droits (3 operations gratuites, credits, abonnements) : laissez false tant que vous n'avez
     pas lance supabase-droits.sql ET active billing dans la base (voir le guide). */
  billing:true,
  /* Moyen de paiement unique : SebPay. Retirer cette ligne ou mettre false pour l'eteindre. */
  sebpay:true,
  /* Marche : abonnement « recommandations » (2 500 FCFA pour 21 jours), paye par SebPay via le relais du projet de la pesee.
     Retirer cette ligne pour eteindre l'achat (les abonnements deja payes continuent). */
  mksub:true,
  /* Paiement manuel Mobile Money retire. Pour le remettre : supprimer la ligne man:false. Kkiapay retire : pour le remettre, ajouter kk:{key:"...",sandbox:false}. */
  man:false,
  /* Marche : base Supabase SEPAREE (projet Faysal-Interconnex-Marche). Cle publique aussi. Retirer cette ligne = retour a l'essai fictif. */
  mk:{url:"https://iqgoupnrjshhxdobqunl.supabase.co",anon:"sb_publishable_yuw-YfSiRu_qQWKhhKF9jg__Fc9EcUA"},
  /* Le site s'ouvre sur le Marche ; les operations restent accessibles par le bouton du bas. */
  start:"mk"
};
