#!/usr/bin/env python3
"""
Génère les modèles Excel gratuits de la famille /modeles :
  - public/modeles/<slug>.xlsx            (le fichier à télécharger)
  - src/lib/programmatic/data/modeles.json (les spécifications lues par le builder de pages)

Source unique : le dictionnaire SPECS ci-dessous. Relancer après toute modification :
  python3 scripts/modeles/build.py
Colonnes : (titre, type, largeur[, option]) avec type text | date | number | eur | list | formula.
Les formules utilisent {r} pour le numéro de ligne.
"""
import json, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'modeles')
JSON_OUT = os.path.join(ROOT, 'src', 'lib', 'programmatic', 'data', 'modeles.json')
ROWS = 200  # lignes pré-formatées

def C(t, kind='text', w=16, opt=None):
    return {'h': t, 'kind': kind, 'w': w, 'opt': opt}

SPECS = [
  {
    'slug': 'suivi-des-devis', 'name': 'Suivi des devis', 'group': 0,
    'intro': 'Un tableau pour suivre chaque devis envoyé, sa date de relance, son statut et le taux de transformation.',
    'cols': [C('N° devis','text',12), C('Client','text',24), C('Date d’envoi','date',14), C('Montant HT','eur',14), C('Statut','list',12,'Envoyé|Relancé|Signé|Perdu'), C('Prochaine relance','date',16), C('Jours depuis envoi','formula',16,'=IF(C{r}="","",TODAY()-C{r})'), C('Motif de perte','text',22)],
    'examples': [['D-001','Atelier Martin','2026-09-02',4200,'Envoyé','2026-09-12',None,''],['D-002','SAS Durand','2026-08-20',8900,'Signé','',None,'']],
    'alert': {'col':'G','rule':'=AND($E{r}="Envoyé",$G{r}<>"",$G{r}>10)','label':'Devis envoyé depuis plus de 10 jours'},
    'steps': ['Saisissez chaque devis à l’envoi : numéro, client, date et montant.', 'Choisissez le statut dans la liste déroulante et mettez à jour après chaque échange.', 'Planifiez la prochaine relance : la ligne passe en orange au-delà de dix jours sans réponse.', 'Une fois par semaine, triez par statut pour relancer ce qui est en attente.', 'Chaque mois, comptez les devis signés et envoyés pour suivre votre taux de transformation.'],
    'limits': [['Les relances dépendent de la mémoire de chacun','Le fichier montre ce qui est en retard, mais n’envoie rien : il faut penser à regarder.'], ['Pas d’historique des échanges','Les e-mails et appels restent ailleurs, sans lien avec le devis.'], ['Un seul utilisateur à la fois','Dès que plusieurs commerciaux le partagent, les versions divergent.']],
    'next': [['Automatiser la relance de devis','/automatiser/relance-de-devis'], ['Automatiser la génération de devis','/automatiser/generation-de-devis'], ['Application web pour le directeur commercial','/pour/directeur-commercial']],
    'faq': [['Comment calculer le taux de transformation ?','Nombre de devis signés divisé par le nombre de devis envoyés sur la même période. Comptez en montant et en nombre : les deux racontent des choses différentes.'], ['Quand ce fichier ne suffit-il plus ?','Quand plusieurs personnes émettent des devis, que des relances sont oubliées ou que vous voulez un reporting sans le reconstituer à la main.']],
  },
  {
    'slug': 'relance-factures-impayees', 'name': 'Relance des factures impayées', 'group': 0,
    'intro': 'Un échéancier des factures clients avec le retard en jours, l’indemnité forfaitaire de 40 € et une estimation des pénalités.',
    'cols': [C('N° facture','text',12), C('Client','text',24), C('Date de facture','date',14), C('Échéance','date',14), C('Montant TTC','eur',14), C('Payée le','date',14), C('Jours de retard','formula',14,'=IF(OR(D{r}="",F{r}<>""),"",MAX(0,TODAY()-D{r}))'), C('Taux annuel (%)','number',14), C('Pénalités estimées','formula',16,'=IF(OR(G{r}="",H{r}=""),"",E{r}*H{r}/100*G{r}/365)'), C('Dernière relance','date',16)],
    'examples': [['F-2026-114','Atelier Martin','2026-08-01','2026-08-31',3600,'',None,12,None,'2026-09-15'],['F-2026-120','SAS Durand','2026-09-05','2026-10-05',5400,'2026-10-02',None,12,None,'']],
    'alert': {'col':'G','rule':'=AND($G{r}<>"",$G{r}>0)','label':'Facture en retard'},
    'steps': ['Saisissez chaque facture émise avec sa date d’échéance et son montant TTC.', 'Indiquez la date de paiement dès l’encaissement : la ligne sort du retard.', 'Saisissez le taux de pénalité de vos conditions de règlement (au moins trois fois le taux d’intérêt légal).', 'Triez par jours de retard décroissant et relancez en commençant par le haut.', 'Notez la date de chaque relance pour ne pas relancer deux fois le même jour.'],
    'limits': [['La relance reste manuelle','Le fichier signale les retards, mais c’est vous qui écrivez et envoyez.'], ['Le paiement est saisi à la main','Il faut rapprocher le relevé bancaire pour renseigner la date de règlement.'], ['Aucun envoi tracé','Les e-mails de relance et leurs réponses sont ailleurs.']],
    'next': [['Automatiser la relance des factures impayées','/automatiser/relance-factures-impayees'], ['Calculateur de pénalités de retard','/calculateur-penalites-retard-paiement'], ['Application web pour le directeur financier','/pour/directeur-financier-daf']],
    'faq': [['L’indemnité de 40 € est-elle dans le calcul ?','Le modèle estime les pénalités ; l’indemnité forfaitaire de recouvrement de 40 € s’y ajoute pour chaque facture payée en retard entre professionnels. Le calculateur en ligne l’inclut.'], ['Le taux est-il obligatoire ?','Le taux de pénalité doit figurer dans vos conditions de règlement et ne peut pas être inférieur à trois fois le taux d’intérêt légal. Vérifiez avec votre conseil.']],
  },
  {
    'slug': 'suivi-de-stock', 'name': 'Suivi de stock', 'group': 3,
    'intro': 'Un tableau de stock avec seuil d’alerte, valeur du stock et indicateur de réapprovisionnement.',
    'cols': [C('Référence','text',14), C('Désignation','text',28), C('Stock actuel','number',14), C('Seuil d’alerte','number',14), C('Prix d’achat HT','eur',14), C('Valeur du stock','formula',16,'=IF(OR(C{r}="",E{r}=""),"",C{r}*E{r})'), C('À commander ?','formula',14,'=IF(OR(C{r}="",D{r}=""),"",IF(C{r}<=D{r},"Oui","Non"))'), C('Fournisseur','text',22)],
    'examples': [['REF-001','Vis inox 6x40',120,200,0.08,None,None,'Fournisseur A'],['REF-002','Joint 25 mm',450,300,0.35,None,None,'Fournisseur B']],
    'alert': {'col':'G','rule':'=$G{r}="Oui"','label':'Stock sous le seuil'},
    'steps': ['Listez vos références avec leur stock actuel et un seuil d’alerte réaliste.', 'Mettez à jour le stock après chaque entrée et sortie.', 'Les lignes sous le seuil passent en orange et affichent « Oui » dans « À commander ».', 'Regroupez les références à commander par fournisseur.', 'Faites un comptage physique d’une partie des références chaque semaine.'],
    'limits': [['Les mouvements sont saisis à la main','Un oubli de saisie fausse le stock sans que rien ne le signale.'], ['Pas de traçabilité','On ne sait pas qui a retiré quoi ni quand.'], ['Le seuil est fixe','Il ne tient pas compte de la consommation récente ni du délai du fournisseur.']],
    'next': [['Automatiser le réapprovisionnement du stock','/automatiser/reapprovisionnement-stock'], ['Automatiser l’inventaire tournant','/automatiser/inventaire-tournant'], ['Remplacer un suivi de stock sur tableur','/remplacer/suivi-de-stock-sur-tableur']],
    'faq': [['Comment fixer le seuil d’alerte ?','Consommation moyenne par jour × délai de livraison du fournisseur, plus une marge de sécurité. Commencez prudent et ajustez après quelques semaines.'], ['Peut-on suivre plusieurs entrepôts ?','Avec ce modèle, ajoutez une colonne « Emplacement » ; au-delà de deux ou trois lieux, un outil dédié devient préférable.']],
  },
  {
    'slug': 'planning-equipe-hebdomadaire', 'name': 'Planning d’équipe hebdomadaire', 'group': 2,
    'intro': 'Un planning de semaine par personne avec total d’heures et contrôle de la durée maximale.',
    'cols': [C('Salarié','text',22), C('Lundi (h)','number',11), C('Mardi (h)','number',11), C('Mercredi (h)','number',12), C('Jeudi (h)','number',11), C('Vendredi (h)','number',12), C('Samedi (h)','number',11), C('Total semaine','formula',14,'=IF(COUNT(B{r}:G{r})=0,"",SUM(B{r}:G{r}))'), C('Contrôle 48 h','formula',14,'=IF(H{r}="","",IF(H{r}>48,"Dépassement","OK"))')],
    'examples': [['Camille Roux',7,7,7,7,7,0,None,None],['Hugo Lambert',8,8,8,8,10,4,None,None]],
    'alert': {'col':'I','rule':'=$I{r}="Dépassement"','label':'Durée hebdomadaire maximale dépassée'},
    'steps': ['Saisissez le nom de chaque salarié et ses heures prévues par jour.', 'Le total de la semaine se calcule seul.', 'Une ligne passe en orange si la durée maximale hebdomadaire de 48 heures est dépassée.', 'Dupliquez la feuille pour chaque semaine.', 'Communiquez le planning dès qu’il est validé.'],
    'limits': [['Pas de règles de repos','Le fichier ne vérifie ni le repos quotidien ni le repos hebdomadaire.'], ['Pas de gestion des absences','Congés et arrêts doivent être recoupés à la main.'], ['Diffusion manuelle','Chacun doit recevoir la bonne version, sans notification.']],
    'next': [['Automatiser le planning des équipes','/automatiser/planning-des-equipes'], ['Automatiser le pointage et les heures','/automatiser/pointage-et-heures'], ['Remplacer un planning sur tableur','/remplacer/planning-sur-tableur']],
    'faq': [['Les limites légales sont-elles prises en compte ?','Seule la durée maximale hebdomadaire de 48 heures est contrôlée. Les repos, les durées quotidiennes et les règles de votre convention restent à vérifier.'], ['Comment gérer les équipes tournantes ?','Ajoutez une colonne « Poste » et une feuille par roulement. Au-delà, un outil de planning dédié est plus sûr.']],
  },
  {
    'slug': 'suivi-des-conges', 'name': 'Suivi des congés', 'group': 2,
    'intro': 'Un tableau de soldes de congés avec jours acquis, pris et restants, et une liste des absences.',
    'cols': [C('Salarié','text',22), C('Date de début','date',14), C('Date de fin','date',14), C('Type','list',16,'Congés payés|RTT|Récupération|Autre'), C('Jours ouvrés','formula',14,'=IF(OR(B{r}="",C{r}=""),"",NETWORKDAYS(B{r},C{r}))'), C('Validé par','text',18), C('Statut','list',12,'Demandé|Validé|Refusé')],
    'examples': [['Camille Roux','2026-12-21','2026-12-31','Congés payés',None,'Direction','Validé'],['Hugo Lambert','2026-11-02','2026-11-04','RTT',None,'','Demandé']],
    'alert': {'col':'G','rule':'=$G{r}="Demandé"','label':'Demande en attente de validation'},
    'steps': ['Chaque demande est saisie avec ses dates et son type.', 'Le nombre de jours ouvrés se calcule seul.', 'Le responsable choisit le statut : les demandes en attente sont en orange.', 'Faites un récapitulatif annuel par salarié avec un tableau croisé.', 'Contrôlez les chevauchements avant de valider.'],
    'limits': [['Pas de solde automatique','Les droits acquis et le solde sont à tenir à la main.'], ['Pas de contrôle de couverture','Le fichier ne signale pas qu’une équipe se retrouve vide.'], ['Jours fériés à renseigner','Le calcul des jours ouvrés ne connaît pas vos jours fériés locaux.']],
    'next': [['Automatiser les demandes de congés','/automatiser/demandes-de-conges'], ['Application web pour le DRH','/pour/directeur-des-ressources-humaines'], ['Automatiser le planning des équipes','/automatiser/planning-des-equipes']],
    'faq': [['Comment prendre en compte les jours fériés ?','La fonction de jours ouvrés accepte une liste de jours fériés en troisième argument : listez-les dans une feuille et référencez-la.'], ['Convient-il à une grande équipe ?','Jusqu’à une vingtaine de personnes, oui. Au-delà, les chevauchements et les soldes deviennent difficiles à tenir.']],
  },
  {
    'slug': 'suivi-des-heures-par-projet', 'name': 'Suivi des heures par projet', 'group': 5,
    'intro': 'Un tableau de saisie des heures par projet avec coût, montant à facturer et temps consommé par rapport au budget.',
    'cols': [C('Date','date',12), C('Collaborateur','text',20), C('Projet','text',22), C('Heures','number',10), C('Taux horaire (€)','eur',14), C('Coût','formula',12,'=IF(OR(D{r}="",E{r}=""),"",D{r}*E{r})'), C('Facturable ?','list',12,'Oui|Non'), C('Commentaire','text',28)],
    'examples': [['2026-10-05','Camille Roux','Refonte intranet',6.5,60,None,'Oui','Atelier de cadrage'],['2026-10-05','Hugo Lambert','Refonte intranet',4,60,None,'Oui','Maquettes']],
    'alert': None,
    'steps': ['Saisissez vos heures chaque jour, pas en fin de semaine.', 'Choisissez si le temps est facturable.', 'Créez un tableau croisé dynamique par projet pour obtenir le total.', 'Comparez le total au budget d’heures vendu.', 'Facturez à partir du détail, sans reconstituer de mémoire.'],
    'limits': [['La saisie dépend de la discipline','Les heures oubliées sont perdues, et personne ne rappelle.'], ['Consolidation manuelle','Rassembler les fichiers de plusieurs personnes est un travail en soi.'], ['Pas de lien avec la facture','La facture se prépare à part, à partir de ce détail.']],
    'next': [['Automatiser la facturation du temps passé','/automatiser/facturation-du-temps-passe'], ['Automatiser le suivi de rentabilité par projet','/automatiser/suivi-de-rentabilite-projets'], ['Application web pour le directeur de projet','/pour/directeur-de-projet']],
    'faq': [['Comment obtenir le total par projet ?','Sélectionnez le tableau et insérez un tableau croisé dynamique : projet en lignes, heures en valeurs.'], ['Peut-on suivre le budget restant ?','Ajoutez une feuille avec le budget d’heures par projet et une formule qui soustrait le total consommé.']],
  },
  {
    'slug': 'budget-previsionnel-tresorerie', 'name': 'Prévision de trésorerie sur 13 semaines', 'group': 0,
    'intro': 'Un plan de trésorerie sur 13 semaines : encaissements, décaissements, solde et alerte sous le seuil.',
    'cols': [C('Semaine','text',12), C('Solde de départ','eur',16), C('Encaissements','eur',16), C('Décaissements','eur',16), C('Solde de fin','formula',16,'=IF(B{r}="","",B{r}+C{r}-D{r})'), C('Seuil minimum','eur',16), C('Alerte','formula',14,'=IF(OR(E{r}="",F{r}=""),"",IF(E{r}<F{r},"Sous le seuil","OK"))')],
    'examples': [['S1',20000,18000,22000,None,5000,None],['S2',None,25000,21000,None,5000,None]],
    'alert': {'col':'G','rule':'=$G{r}="Sous le seuil"','label':'Solde sous le seuil minimum'},
    'steps': ['Saisissez le solde bancaire de départ en première ligne.', 'Pour chaque semaine, indiquez les encaissements attendus et les décaissements prévus.', 'Reportez le solde de fin dans le solde de départ de la semaine suivante.', 'Fixez un seuil minimum : les semaines sous le seuil passent en orange.', 'Mettez à jour chaque semaine avec le réalisé.'],
    'limits': [['Les prévisions sont déclaratives','Elles reposent sur les échéances théoriques, pas sur les retards réels des clients.'], ['Report du solde manuel','Il faut recopier le solde de fin dans la semaine suivante.'], ['Pas de rapprochement bancaire','Le réalisé se met à jour à la main.']],
    'next': [['Automatiser le suivi de trésorerie','/automatiser/suivi-de-tresorerie'], ['Automatiser la relance des factures impayées','/automatiser/relance-factures-impayees'], ['Application web pour le directeur financier','/pour/directeur-financier-daf']],
    'faq': [['Pourquoi 13 semaines ?','C’est un horizon assez court pour être fiable et assez long pour anticiper un creux. Beaucoup de directions financières l’utilisent comme horizon de pilotage.'], ['Un plan de trésorerie remplace-t-il un expert-comptable ?','Non : c’est un outil de pilotage. Les hypothèses et le financement se discutent avec votre expert-comptable.']],
  },
  {
    'slug': 'notes-de-frais', 'name': 'Notes de frais', 'group': 0,
    'intro': 'Un tableau de notes de frais avec catégorie, TVA, plafond par catégorie et statut de validation.',
    'cols': [C('Date','date',12), C('Salarié','text',20), C('Catégorie','list',16,'Repas|Transport|Hébergement|Autre'), C('Montant TTC','eur',14), C('TVA récupérable','eur',14), C('Justificatif joint ?','list',16,'Oui|Non'), C('Plafond OK ?','formula',14,'=IF(D{r}="","",IF(AND(C{r}="Repas",D{r}>25),"Dépassement","OK"))'), C('Statut','list',12,'Soumis|Validé|Refusé')],
    'examples': [['2026-10-03','Camille Roux','Repas',18.5,3.08,'Oui',None,'Soumis'],['2026-10-04','Hugo Lambert','Transport',42,7,'Non',None,'Soumis']],
    'alert': {'col':'G','rule':'=$G{r}="Dépassement"','label':'Plafond dépassé'},
    'steps': ['Chaque salarié saisit ses dépenses avec la catégorie et le montant TTC.', 'Indiquez si le justificatif est joint.', 'Le plafond repas (modifiable) signale les dépassements.', 'Le responsable valide ou refuse.', 'À la fin du mois, additionnez les notes validées par salarié.'],
    'limits': [['Justificatifs hors fichier','Les tickets sont dans des enveloppes ou des e-mails, séparés des lignes.'], ['Pas de circuit de validation','Le fichier ne prévient personne qu’une note attend.'], ['Barème kilométrique à part','Les indemnités kilométriques se calculent dans un autre tableau.']],
    'next': [['Automatiser les notes de frais','/automatiser/notes-de-frais'], ['Application web pour le responsable comptable','/pour/responsable-comptable'], ['Automatiser la validation des achats','/automatiser/validation-des-achats']],
    'faq': [['Quel plafond de repas appliquer ?','Le plafond de ce modèle (25 €) est un exemple à adapter à votre politique de frais. Il n’a pas de valeur légale.'], ['Les justificatifs doivent-ils être conservés ?','Oui, pendant les durées prévues par la réglementation comptable et fiscale. Vérifiez avec votre expert-comptable.']],
  },
  {
    'slug': 'suivi-des-clients-et-affaires', 'name': 'Suivi des clients et des affaires', 'group': 1,
    'intro': 'Un mini-CRM sur tableur : prospects, étape, montant estimé, prochaine action et valeur pondérée du pipeline.',
    'cols': [C('Entreprise','text',24), C('Contact','text',20), C('Étape','list',16,'Prospect|Qualifié|Devis envoyé|Négociation|Gagné|Perdu'), C('Montant estimé','eur',14), C('Probabilité (%)','number',14), C('Valeur pondérée','formula',16,'=IF(OR(D{r}="",E{r}=""),"",D{r}*E{r}/100)'), C('Prochaine action','text',26), C('Date prochaine action','date',18)],
    'examples': [['Atelier Martin','M. Martin','Devis envoyé',8000,50,None,'Relancer par téléphone','2026-10-14'],['SAS Durand','Mme Durand','Qualifié',12000,25,None,'Envoyer une proposition','2026-10-16']],
    'alert': {'col':'H','rule':'=AND($H{r}<>"",$H{r}<TODAY())','label':'Action en retard'},
    'steps': ['Créez une ligne par affaire avec l’entreprise et le contact.', 'Choisissez l’étape et estimez une probabilité honnête.', 'Notez toujours la prochaine action et sa date : elle passe en orange si elle est en retard.', 'Additionnez la valeur pondérée pour prévoir le chiffre d’affaires.', 'Faites le point chaque semaine, ligne par ligne.'],
    'limits': [['Pas d’historique d’échanges','Les e-mails et appels ne sont pas rattachés à la fiche.'], ['Une seule version à la fois','Dès que plusieurs commerciaux l’utilisent, les modifications se croisent.'], ['Aucun rappel automatique','Les actions en retard sont visibles, mais personne n’est prévenu.']],
    'next': [['Application web pour le directeur commercial','/pour/directeur-commercial'], ['Remplacer un CRM sur tableur','/remplacer/crm-sur-tableur'], ['Automatiser le reporting commercial','/automatiser/reporting-commercial']],
    'faq': [['Comment estimer la probabilité ?','Basez-vous sur votre historique : part des affaires gagnées à chaque étape. À défaut, restez prudent plutôt qu’optimiste.'], ['Jusqu’à combien d’affaires ce modèle tient-il ?','Quelques dizaines d’affaires actives par commercial. Au-delà, ou à plusieurs, un CRM devient nécessaire.']],
  },
  {
    'slug': 'suivi-des-contrats-et-echeances', 'name': 'Suivi des contrats et échéances', 'group': 4,
    'intro': 'Un tableau des contrats avec date d’échéance, préavis, délai restant et alerte avant la date limite de résiliation.',
    'cols': [C('Contrat','text',26), C('Contrepartie','text',22), C('Date de début','date',14), C('Date d’échéance','date',14), C('Préavis (jours)','number',14), C('Date limite de résiliation','formula',20,'=IF(OR(D{r}="",E{r}=""),"",D{r}-E{r})'), C('Jours restants','formula',14,'=IF(F{r}="","",F{r}-TODAY())'), C('Montant annuel','eur',14)],
    'examples': [['Maintenance copieurs','Prestataire A','2025-01-01','2026-12-31',90,None,None,2400],['Assurance locaux','Assureur B','2024-06-01','2027-05-31',60,None,None,3100]],
    'alert': {'col':'G','rule':'=AND($G{r}<>"",$G{r}<=60)','label':'Date limite de résiliation dans moins de 60 jours'},
    'steps': ['Listez chaque contrat avec sa date d’échéance et son préavis.', 'La date limite de résiliation se calcule seule.', 'La ligne passe en orange à moins de soixante jours de la date limite.', 'Décidez de reconduire ou de résilier avant cette date.', 'Archivez le contrat signé et son avenant dans un dossier unique.'],
    'limits': [['Pas de lien avec le document','Le contrat signé est ailleurs, et la clause exacte aussi.'], ['Pas d’alerte envoyée','Le tableau avertit seulement si quelqu’un l’ouvre.'], ['Pas d’historique des renégociations','Les avenants et les prix passés ne sont pas conservés.']],
    'next': [['Automatiser le renouvellement de contrats','/automatiser/renouvellement-de-contrats'], ['Automatiser les contrats et signatures','/automatiser/signature-et-contrats'], ['Application web pour le responsable juridique','/pour/responsable-juridique']],
    'faq': [['Qu’est-ce que le préavis ?','C’est le délai à respecter avant l’échéance pour résilier ou ne pas reconduire un contrat. Il figure dans les conditions du contrat.'], ['Les clauses de tacite reconduction ?','Selon le type de contrat, des informations préalables au client peuvent être obligatoires. Vérifiez avec votre conseil.']],
  },
  {
    'slug': 'suivi-des-reclamations', 'name': 'Suivi des réclamations clients', 'group': 1,
    'intro': 'Un registre de réclamations avec gravité, responsable, délai de réponse et cause récurrente.',
    'cols': [C('Date','date',12), C('Client','text',22), C('Objet','text',30), C('Gravité','list',12,'Faible|Moyenne|Élevée'), C('Responsable','text',18), C('Réponse apportée le','date',18), C('Délai (jours)','formula',14,'=IF(OR(A{r}="",F{r}=""),"",F{r}-A{r})'), C('Cause','list',18,'Livraison|Qualité|Facturation|Information|Autre'), C('Statut','list',12,'Ouverte|En cours|Clôturée')],
    'examples': [['2026-10-01','Atelier Martin','Colis incomplet','Moyenne','Service livraison','2026-10-03',None,'Livraison','Clôturée'],['2026-10-06','SAS Durand','Facture erronée','Élevée','Comptabilité','',None,'Facturation','En cours']],
    'alert': {'col':'I','rule':'=AND($I{r}<>"Clôturée",$I{r}<>"",$F{r}="")','label':'Réclamation sans réponse'},
    'steps': ['Enregistrez chaque réclamation le jour même.', 'Attribuez une gravité et un responsable.', 'Notez la date de réponse : le délai se calcule seul.', 'Classez la cause pour repérer ce qui revient.', 'Faites une revue mensuelle des causes récurrentes.'],
    'limits': [['Pas d’échéance automatique','Une réclamation sans réponse n’est vue que si quelqu’un regarde.'], ['Pièces séparées','Les photos, e-mails et bons de livraison restent hors du fichier.'], ['Pas d’accusé de réception','Le client n’est pas prévenu automatiquement de la prise en charge.']],
    'next': [['Automatiser le traitement des réclamations','/automatiser/traitement-des-reclamations'], ['Application web pour le service client','/pour/responsable-service-client'], ['Application web pour le responsable qualité','/pour/responsable-qualite']],
    'faq': [['Quel délai de réponse viser ?','Cela dépend de votre activité et de vos engagements. Fixez un délai par gravité et suivez-le : l’important est de répondre dans le délai annoncé.'], ['À quoi sert la cause ?','À repérer les problèmes qui reviennent et à les traiter à la source, pas seulement dossier par dossier.']],
  },
  {
    'slug': 'suivi-de-maintenance-preventive', 'name': 'Suivi de maintenance préventive', 'group': 3,
    'intro': 'Un planning d’entretien par équipement avec périodicité, prochaine échéance et alerte avant la date.',
    'cols': [C('Équipement','text',26), C('Localisation','text',18), C('Périodicité (jours)','number',16), C('Dernière intervention','date',18), C('Prochaine échéance','formula',18,'=IF(OR(C{r}="",D{r}=""),"",D{r}+C{r})'), C('Jours restants','formula',14,'=IF(E{r}="","",E{r}-TODAY())'), C('Intervenant','text',18), C('Observations','text',28)],
    'examples': [['Compresseur atelier','Atelier','180','2026-06-15',None,None,'Technicien interne',''],['Extincteurs bâtiment A','Bâtiment A','365','2026-03-01',None,None,'Prestataire',''],],
    'alert': {'col':'F','rule':'=AND($F{r}<>"",$F{r}<=30)','label':'Échéance dans moins de 30 jours'},
    'steps': ['Listez chaque équipement avec sa périodicité d’entretien.', 'Renseignez la date de la dernière intervention.', 'La prochaine échéance se calcule seule.', 'Les lignes à moins de trente jours passent en orange.', 'Après chaque intervention, mettez à jour la date et notez les observations.'],
    'limits': [['Aucun ordre de travail','Le fichier signale l’échéance, mais ne la planifie ni ne l’affecte.'], ['Pas de stock de pièces','Les pièces nécessaires ne sont pas vérifiées.'], ['Pas d’historique détaillé','Seule la dernière intervention est visible.']],
    'next': [['Automatiser la maintenance préventive','/automatiser/maintenance-preventive'], ['Application web pour le responsable maintenance','/pour/responsable-maintenance'], ['Automatiser les contrôles réglementaires','/automatiser/controles-reglementaires']],
    'faq': [['Les contrôles réglementaires sont-ils à part ?','Oui : ajoutez une colonne « Réglementaire » pour les distinguer, car leur périodicité est imposée.'], ['Comment suivre des équipements nombreux ?','Au-delà de quelques dizaines, un outil de maintenance avec ordres de travail devient préférable.']],
  },
  {
    'slug': 'suivi-des-commandes-fournisseurs', 'name': 'Suivi des commandes fournisseurs', 'group': 3,
    'intro': 'Un tableau de commandes d’achat avec date de livraison prévue, retard et rapprochement de la facture.',
    'cols': [C('N° commande','text',14), C('Fournisseur','text',22), C('Date de commande','date',16), C('Livraison prévue','date',16), C('Livré le','date',14), C('Retard (jours)','formula',14,'=IF(OR(D{r}="",E{r}<>""),"",MAX(0,TODAY()-D{r}))'), C('Montant HT','eur',14), C('Facture reçue ?','list',14,'Oui|Non'), C('Payée ?','list',10,'Oui|Non')],
    'examples': [['C-310','Fournisseur A','2026-09-20','2026-10-05','2026-10-04',None,3200,'Oui','Non'],['C-311','Fournisseur B','2026-09-28','2026-10-08','',None,1450,'Non','Non']],
    'alert': {'col':'F','rule':'=AND($F{r}<>"",$F{r}>0)','label':'Livraison en retard'},
    'steps': ['Saisissez chaque commande avec la livraison prévue.', 'Notez la date de livraison réelle à la réception.', 'Les livraisons en retard passent en orange.', 'Cochez la réception de la facture et son paiement.', 'Avant paiement, comparez commande, livraison et facture.'],
    'limits': [['Relances manuelles','Aucun rappel n’est envoyé au fournisseur.'], ['Rapprochement visuel','Le contrôle commande-livraison-facture se fait à l’œil.'], ['Pas de budget en cours','Les engagements par service ne sont pas consolidés.']],
    'next': [['Automatiser les commandes fournisseurs','/automatiser/commandes-fournisseurs'], ['Automatiser la validation des achats','/automatiser/validation-des-achats'], ['Application web pour le responsable achats','/pour/responsable-achats']],
    'faq': [['Qu’est-ce que le contrôle en trois points ?','Comparer la commande, la réception et la facture avant de payer : c’est la meilleure protection contre les erreurs de prix et de quantités.'], ['Peut-on suivre les achats par service ?','Ajoutez une colonne « Service » et un tableau croisé pour consolider les engagements.']],
  },
  {
    'slug': 'suivi-des-formations-et-habilitations', 'name': 'Suivi des formations et habilitations', 'group': 2,
    'intro': 'Un tableau des formations et habilitations par salarié avec date de validité et alerte avant expiration.',
    'cols': [C('Salarié','text',22), C('Formation / habilitation','text',30), C('Date d’obtention','date',16), C('Validité (mois)','number',14), C('Date d’expiration','formula',16,'=IF(OR(C{r}="",D{r}=""),"",EDATE(C{r},D{r}))'), C('Jours restants','formula',14,'=IF(E{r}="","",E{r}-TODAY())'), C('Organisme','text',20), C('Attestation jointe ?','list',16,'Oui|Non')],
    'examples': [['Camille Roux','Habilitation électrique','2025-02-10',36,None,None,'Organisme A','Oui'],['Hugo Lambert','CACES chariot','2023-11-20',60,None,None,'Organisme B','Oui']],
    'alert': {'col':'F','rule':'=AND($F{r}<>"",$F{r}<=90)','label':'Expiration dans moins de 90 jours'},
    'steps': ['Saisissez chaque formation ou habilitation avec sa date et sa durée de validité.', 'La date d’expiration se calcule seule.', 'Les lignes à moins de quatre-vingt-dix jours passent en orange.', 'Planifiez le renouvellement avant l’expiration.', 'Classez l’attestation et cochez sa présence.'],
    'limits': [['Alertes uniquement visuelles','Personne n’est prévenu si le fichier reste fermé.'], ['Attestations hors fichier','Les justificatifs sont dans des dossiers à part.'], ['Pas de blocage d’affectation','Rien n’empêche d’affecter une personne dont l’habilitation a expiré.']],
    'next': [['Automatiser le suivi des formations','/automatiser/suivi-des-formations'], ['Automatiser les certificats et habilitations','/automatiser/certificats-et-habilitations'], ['Application web pour le responsable formation','/pour/responsable-formation']],
    'faq': [['Quelle durée de validité renseigner ?','Celle indiquée sur l’attestation ou fixée par la réglementation applicable. En cas de doute, demandez à l’organisme de formation.'], ['Peut-on suivre les sous-traitants ?','Oui : ajoutez-les dans le même tableau avec une colonne « Entreprise ».']],
  },
  {
    'slug': 'registre-des-traitements-rgpd', 'name': 'Registre des traitements RGPD simplifié', 'group': 4,
    'intro': 'Un registre simplifié des traitements de données personnelles : finalité, catégories de données, base légale, durée et sous-traitants.',
    'cols': [C('Traitement','text',26), C('Finalité','text',30), C('Catégories de données','text',28), C('Personnes concernées','text',22), C('Base légale','list',20,'Contrat|Obligation légale|Intérêt légitime|Consentement|Autre'), C('Destinataires / sous-traitants','text',28), C('Durée de conservation','text',22), C('Mesures de sécurité','text',28), C('Dernière revue','date',14)],
    'examples': [['Gestion des clients','Exécuter les contrats et la facturation','Identité, coordonnées, historique de commandes','Clients','Contrat','Hébergeur, comptabilité','5 ans après la fin du contrat','Droits par rôle, sauvegardes','2026-09-01'],['Candidatures','Recruter','CV, coordonnées','Candidats','Intérêt légitime','Aucun','2 ans','Accès restreint','2026-09-01']],
    'alert': None,
    'steps': ['Listez chaque traitement de données personnelles de votre activité.', 'Pour chacun, précisez la finalité, les données, les personnes et la base légale.', 'Indiquez la durée de conservation et les mesures de sécurité.', 'Listez les destinataires et sous-traitants.', 'Revoyez le registre au moins une fois par an.'],
    'limits': [['Un tableur n’est pas un système de conformité','Il documente mais n’applique pas les durées ni les droits des personnes.'], ['Les demandes d’exercice de droits sont à part','Le délai d’un mois n’est suivi nulle part.'], ['Mise à jour irrégulière','Un registre non revu devient vite faux.']],
    'next': [['Automatiser le registre RGPD','/automatiser/registre-rgpd'], ['Application web pour le responsable conformité','/pour/responsable-conformite'], ['RGPD et application web métier','/questions/rgpd-et-application-web-metier']],
    'faq': [['Le registre est-il obligatoire ?','Il l’est pour la plupart des organisations qui traitent des données personnelles. Les exceptions sont étroites ; vérifiez avec votre conseil ou le délégué à la protection des données.'], ['Ce modèle suffit-il pour un contrôle ?','C’est une base simplifiée. Un contrôle attend un registre complet et à jour ; faites-le valider par votre conseil.']],
  },
  {
    'slug': 'calcul-de-rentabilite-par-projet', 'name': 'Calcul de rentabilité par projet', 'group': 5,
    'intro': 'Un tableau qui compare, pour chaque projet, le montant vendu aux coûts réels et calcule la marge.',
    'cols': [C('Projet','text',26), C('Client','text',22), C('Montant vendu HT','eur',18), C('Heures passées','number',14), C('Coût horaire (€)','eur',16), C('Achats et frais','eur',16), C('Coût total','formula',14,'=IF(OR(D{r}="",E{r}=""),"",D{r}*E{r}+IF(F{r}="",0,F{r}))'), C('Marge (€)','formula',14,'=IF(OR(C{r}="",G{r}=""),"",C{r}-G{r})'), C('Marge (%)','formula',12,'=IF(OR(C{r}="",H{r}=""),"",H{r}/C{r}*100)')],
    'examples': [['Refonte intranet','Atelier Martin',12000,140,55,600,None,None,None],['Portail client','SAS Durand',9000,160,55,0,None,None,None]],
    'alert': {'col':'I','rule':'=AND($I{r}<>"",$I{r}<20)','label':'Marge inférieure à 20 %'},
    'steps': ['Saisissez le montant vendu de chaque projet.', 'Reportez les heures passées et le coût horaire moyen.', 'Ajoutez les achats et frais refacturables ou non.', 'La marge en euros et en pourcentage se calcule seule.', 'Les projets sous 20 % de marge passent en orange : le seuil se modifie.'],
    'limits': [['Heures saisies ailleurs','Les heures viennent d’un autre fichier, ressaisies ici.'], ['Coût horaire moyen','Un taux unique lisse des profils très différents.'], ['Calcul a posteriori','La marge se lit à la fin, quand il est trop tard pour agir.']],
    'next': [['Automatiser le suivi de rentabilité par projet','/automatiser/suivi-de-rentabilite-projets'], ['Automatiser la facturation du temps passé','/automatiser/facturation-du-temps-passe'], ['Application web pour le directeur technique','/pour/directeur-technique']],
    'faq': [['Quel coût horaire utiliser ?','Le salaire chargé divisé par les heures effectivement travaillées, éventuellement majoré des frais de structure. Utilisez la même base pour tous vos projets.'], ['Quelle marge viser ?','Elle dépend de votre activité. L’important est de la connaître avant la fin du projet pour pouvoir agir.']],
  },
]

import sys; sys.path.insert(0, os.path.dirname(__file__))
from specs2 import make as _make2
SPECS += _make2(C)
from specs3 import make as _make3
SPECS += _make3(C)

GROUPS = ['Argent et facturation', 'Ventes et relation client', 'Équipes et planning', 'Stocks, achats et maintenance', 'Documents et conformité', 'Pilotage et rentabilité']

THIN = Side(style='thin', color='D0D5DD')
HEAD_FILL = PatternFill('solid', fgColor='1F4FBF')
EX_FILL = PatternFill('solid', fgColor='F2F4F7')
CALC_FILL = PatternFill('solid', fgColor='EAF1FF')
ALERT_FILL = PatternFill('solid', fgColor='FFE0B2')

def build_workbook(spec):
    wb = Workbook()
    ws = wb.active
    ws.title = 'Données'
    cols = spec['cols']
    for i, c in enumerate(cols, start=1):
        cell = ws.cell(row=1, column=i, value=c['h'])
        cell.font = Font(bold=True, color='FFFFFF')
        cell.fill = HEAD_FILL
        cell.alignment = Alignment(wrap_text=True, vertical='center')
        ws.column_dimensions[cell.column_letter].width = c['w']
    ws.row_dimensions[1].height = 32
    ws.freeze_panes = 'A2'
    # lignes de données
    for r in range(2, ROWS + 2):
        for i, c in enumerate(cols, start=1):
            cell = ws.cell(row=r, column=i)
            cell.border = Border(bottom=THIN)
            k = c['kind']
            if k == 'date':
                cell.number_format = 'DD/MM/YYYY'
            elif k == 'eur':
                cell.number_format = '#,##0.00 "€"'
            elif k == 'formula':
                cell.value = c['opt'].replace('{r}', str(r))
                cell.fill = CALC_FILL
                if c['h'].startswith('Fin de'):
                    cell.number_format = 'DD/MM/YYYY'
                if '€' in c['h'] or 'Montant' in c['h'] or 'Coût' in c['h'] or 'Pénalités' in c['h'] or 'Valeur' in c['h'] or c['h'] in ('Reste', 'Écart', 'Marge prévisionnelle'):
                    cell.number_format = '#,##0.00 "€"'
                if '%' in c['h']:
                    cell.number_format = '0.0'
                if c['h'].startswith('Jours') or 'Date' in c['h'] or 'Prochaine échéance' in c['h'] or 'expiration' in c['h']:
                    if 'Date' in c['h'] or 'échéance' in c['h'] or 'expiration' in c['h']:
                        cell.number_format = 'DD/MM/YYYY'
    # exemples
    for ri, row in enumerate(spec['examples'], start=2):
        for ci, v in enumerate(row, start=1):
            c = cols[ci - 1]
            if c['kind'] == 'formula' or v is None:
                continue
            if c['kind'] == 'date' and isinstance(v, str) and v:
                import datetime
                v = datetime.date.fromisoformat(v)
            if c['kind'] == 'number' and isinstance(v, str) and v.isdigit():
                v = int(v)
            ws.cell(row=ri, column=ci, value=(v if v != '' else None))
    # listes déroulantes
    for i, c in enumerate(cols, start=1):
        if c['kind'] == 'list':
            dv = DataValidation(type='list', formula1='"' + c['opt'].replace('|', ',') + '"', allow_blank=True)
            ws.add_data_validation(dv)
            letter = ws.cell(row=1, column=i).column_letter
            dv.add(f'{letter}2:{letter}{ROWS + 1}')
    # alerte conditionnelle
    if spec.get('alert'):
        last = ws.cell(row=1, column=len(cols)).column_letter
        rule = spec['alert']['rule'].replace('{r}', '2')
        ws.conditional_formatting.add(f'A2:{last}{ROWS + 1}', FormulaRule(formula=[rule.lstrip('=')], fill=ALERT_FILL))
    # mode d'emploi
    guide = wb.create_sheet('Mode d’emploi')
    guide.column_dimensions['A'].width = 110
    lines = [spec['name'], '', spec['intro'], '', 'Comment l’utiliser']
    lines += [f'{n}. {t}' for n, t in enumerate(spec['steps'], start=1)]
    if spec.get('alert'):
        lines += ['', 'Alerte (surlignage orange) : ' + spec['alert']['label'] + '.']
    lines += ['', 'Les colonnes bleutées contiennent des formules : ne les écrasez pas. Les lignes grisées d’exemple peuvent être effacées.',
              '', 'Modèle gratuit proposé par Trinity Studio — https://trinitystudio.fr/modeles/' + spec['slug'],
              'Quand ce tableau ne suffit plus : https://trinitystudio.fr/remplacer']
    for i, t in enumerate(lines, start=1):
        c = guide.cell(row=i, column=1, value=t)
        c.alignment = Alignment(wrap_text=True, vertical='top')
        if i == 1:
            c.font = Font(bold=True, size=14)
        if t == 'Comment l’utiliser':
            c.font = Font(bold=True)
    # grisé des lignes d'exemple
    for ri in range(2, len(spec['examples']) + 2):
        for ci in range(1, len(cols) + 1):
            if cols[ci - 1]['kind'] != 'formula':
                ws.cell(row=ri, column=ci).fill = EX_FILL
    return wb

def main():
    os.makedirs(OUT, exist_ok=True)
    out_specs = []
    for s in SPECS:
        wb = build_workbook(s)
        wb.save(os.path.join(OUT, s['slug'] + '.xlsx'))
        out_specs.append({
            'slug': s['slug'], 'name': s['name'], 'group': s['group'], 'intro': s['intro'],
            'columns': [c['h'] for c in s['cols']],
            'steps': s['steps'],
            'limits': [{'title': a, 'text': b} for a, b in s['limits']],
            'next': [{'label': a, 'href': b} for a, b in s['next']],
            'faq': [{'q': a, 'a': b} for a, b in s['faq']],
            'alert': s['alert']['label'] if s.get('alert') else None,
        })
    with open(JSON_OUT, 'w', encoding='utf8') as f:
        json.dump({'groups': GROUPS, 'items': out_specs}, f, ensure_ascii=False, indent=1)
    mjs = os.path.join(ROOT, 'src', 'lib', 'programmatic', 'modeles.mjs')
    with open(mjs, 'w', encoding='utf8') as f:
        f.write('/** Liste des pages /modeles — généré par scripts/modeles/build.py (ne pas éditer). */\n')
        f.write('export const MODELES_GROUPS = ' + json.dumps(GROUPS, ensure_ascii=False) + ';\n')
        f.write('export const MODELES_LIST = [\n' + ''.join('  ' + json.dumps({'slug': s['slug'], 'name': s['name'], 'group': s['group']}, ensure_ascii=False) + ',\n' for s in out_specs) + '];\n')
        f.write('export const MODELES_SLUGS = MODELES_LIST.map((x) => x.slug);\n')
    open(mjs[:-4] + '.d.mts', 'w').write('export const MODELES_GROUPS: string[];\nexport const MODELES_LIST: { slug: string; name: string; group: number }[];\nexport const MODELES_SLUGS: string[];\n')
    print(f'{len(out_specs)} modèles écrits dans {OUT}')

if __name__ == '__main__':
    main()
