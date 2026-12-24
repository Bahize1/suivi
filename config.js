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
  /* Marche : abonnement « recommandations » (2 500 FCFA pour 21 jours), paye par SebPay (fonction mk-sebpay du projet de la pesee).
     Retirer cette ligne pour eteindre l'achat (les abonnements deja payes continuent). */
  mksub:true,
  /* Paiement manuel Mobile Money retire. Pour le remettre : supprimer la ligne man:false. Kkiapay retire : pour le remettre, ajouter kk:{key:"...",sandbox:false}. */
  man:false,
  /* Marche : UN SEUL COMPTE depuis la version 5.0.1.0 (21/12/2026) : le Marche est dans le projet de la pesee (one:true).
     L'adresse et la cle de cette ligne (les memes que plus haut, publiques) servent seulement aux anciennes versions de l'appli.
     Retirer cette ligne = retour a l'essai fictif. */
  mk:{one:true,url:"https://ltrxlnbgtkpxklmfeace.supabase.co",anon:"sb_publishable_fIkl1wPHtt60CGfGg0jjuA_A9-URcGU"},
  /* Application Android : derniere version PUBLIEE (flux « Publier l'APK » du depot faysal-calcnote). A changer seulement quand la nouvelle APK
     est en ligne : le bouton « Telecharger » l'affiche, et l'appli deja installee annonce « Nouvelle version ». */
  apkv:"5.0.6.0",
  /* Le site s'ouvre sur le Marche ; les operations restent accessibles par le bouton du bas. */
  start:"mk"
};
