// Le parole italiane di ogni fallimento (failureMessages.ts).

import type { FailureMessages } from './failureMessages.ts';

export const itFailures: FailureMessages = {
  codes: {
    plan_inactive: 'Il vostro piano TensorPass non è attivo. Scegliete un piano in {wallet} per continuare a usarlo.',
    plan_budget_spent: 'Il vostro piano TensorPass ha usato il budget di questo mese. Passate a un piano più ampio in '
      + '{wallet}, oppure aspettate il mese prossimo.',
    plan_level_not_included: 'Il vostro piano TensorPass non include questo livello di intelligenza. Scegliete un '
      + 'altro livello in {wallet}, oppure passate a un piano più ampio.',
    account_signed_out: '{account} vi ha disconnesso. Accedete di nuovo a {account} in {wallet}, poi riprovate.',
    account_key_invalid: 'La chiave API di {account} è stata rifiutata. Sostituitela in {wallet}, poi riprovate.',
    account_no_credit: 'Il vostro account {account} non ha più credito. Aggiungete credito presso {account}, oppure '
      + 'scegliete un altro account in {wallet}.',
    account_limit: '{account} ha raggiunto il limite di utilizzo per ora. Riprovate più tardi, oppure scegliete un '
      + 'altro account in {wallet}.',
    conversation_too_long: 'Questa conversazione è troppo lunga per {account}. Iniziate una nuova conversazione, '
      + 'oppure inviate meno file.',
    provider_down: '{account} non risponde in questo momento. Riprovate tra un attimo.',
    provider_unreachable: '{account} non è raggiungibile. Controllate la connessione internet, poi riprovate.',
    model_unavailable: '{account} non offre questo modello. Scegliete un altro modello per questo sito in {wallet}.',
    provider_refused: '{account} non ha potuto rispondere a questa domanda. Riprovate, oppure scegliete un altro '
      + 'account in {wallet}.',
    answer_interrupted: 'La risposta si è fermata prima della fine. Fate di nuovo la domanda per avere la risposta '
      + 'intera.',
    site_busy: 'Questo sito fa troppe domande insieme. Attendete un attimo, poi riprovate.',
    site_daily_limit: 'Questo sito ha usato l\'IA che può usare oggi. Alzate il limite giornaliero nelle '
      + 'impostazioni di {wallet}, oppure riprovate domani.',
    site_dictation_limit: 'Questo sito ha usato i minuti di dettatura di oggi. Scrivete la domanda, oppure alzate il '
      + 'limite nelle impostazioni di {wallet}.',
    wallet_locked: '{wallet} è bloccato. Sbloccatelo, poi riprovate.',
    wallet_not_set_up: '{wallet} non è ancora configurato. Aprite {wallet} per configurarlo, poi riprovate.',
    no_account: '{wallet} non ha ancora nessun account di IA. Aggiungetene uno in {wallet}, poi riprovate.',
    account_removed: 'L\'account che rispondeva non è più in {wallet}. Fate di nuovo la domanda per rispondere con '
      + 'un altro account.',
    site_not_connected: 'Questo sito non è ancora collegato alla vostra IA. Collegatelo, poi riprovate.',
    approval_needed: '{wallet} attende la vostra approvazione per questo sito. Fate clic su Collegate la vostra IA '
      + 'per approvarlo.',
    site_declined: 'Avete rifiutato questo sito in {wallet}. Collegatelo di nuovo per approvarlo.',
    wallet_window_closed: 'La finestra di {wallet} si è chiusa prima della fine. Collegate di nuovo il sito per '
      + 'finire.',
    wallet_stopped: '{wallet} si è fermato prima della fine. Riprovate.',
    answer_stopped: 'La risposta è stata interrotta in {wallet}. Fate di nuovo la domanda quando volete.',
    wallet_updated: '{wallet} è stato aggiornato. Ricaricate questa pagina per continuare a usarlo.',
    wallet_error: '{wallet} non ha potuto rispondere. Riprovate tra un attimo.',
    dictation_unavailable: '{account} non accetta la dettatura. Scrivete la domanda, oppure scegliete in {wallet} un '
      + 'account che la accetta.',
    site_tools_failed: 'Gli strumenti di questo sito non rispondono. Riprovate tra un attimo.',
  },
  local: {
    approval_needed: 'TensorPass attende la vostra approvazione per questo sito. Toccate la notifica di TensorPass '
      + 'per approvarlo.',
    wallet_window_closed: 'TensorPass si è chiuso prima della fine. Toccate di nuovo Usa TensorPass per finire.',
    wallet_stopped: 'TensorPass si è chiuso su questo telefono. Aprite TensorPass, poi riprovate.',
  },
  web: {
    plan_inactive: 'Il vostro piano TensorPass non è attivo. Scegliete un piano per continuare a usarlo.',
    plan_budget_spent: 'Il vostro piano TensorPass ha usato il budget di questo mese. Passate a un piano più ampio, '
      + 'oppure aspettate il mese prossimo.',
    plan_level_not_included: 'Il vostro piano TensorPass non include questo livello di intelligenza. Passate a un '
      + 'piano più ampio per usarlo.',
    account_signed_out: '{account} vi ha disconnesso. Collegate di nuovo la vostra IA per accedere.',
    account_no_credit: 'Il vostro account {account} non ha più credito. Aggiungete credito presso {account}, oppure '
      + 'collegate un altro account.',
    account_limit: '{account} ha raggiunto il limite di utilizzo per ora. Riprovate più tardi.',
    model_unavailable: '{account} non offre il modello che usa questo sito. Collegate un altro account, oppure '
      + 'riprovate più tardi.',
    provider_refused: '{account} non ha potuto rispondere a questa domanda. Riprovate tra un attimo.',
    dictation_unavailable: '{account} non accetta la dettatura. Scrivete invece la domanda.',
  },
  generic: 'Qualcosa non ha funzionato. Riprovate tra un attimo.',
};
