class NotificationService {

constructor() {
this.observers = [];
}

subscribe(utilisateur) {
this.observers.push(utilisateur);
}

notifierRetards(transactions) {

const today = new Date();

transactions.forEach(transaction => {

if (!transaction.rendu && transaction.dateRetour < today) {

transaction.utilisateur.notifier(
`Le livre ${transaction.livre.titre} est en retard`
);

}

});

}

}

module.exports = NotificationService;