// Simulated wallets
let exporterWallet = { owner: "ExporterCo", currency: "KES", balance: 15000 };
let recipients = {
    "importer1": { owner: "ImporterCo", currency: "UGX", balance: 5000 }
};

// Login function (simulation)
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if(username && password) {
        alert("Login successful! KYC verified.");
    } else {
        alert("Please enter username and password.");
    }
}

// Transfer function
function transfer() {
    const recipientName = document.getElementById('recipient').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const currency = document.getElementById('currency').value;
    
    const fxRate = getFxRate(currency);

    if (!recipients[recipientName]) {
        document.getElementById('status').innerText = "Recipient not found";
        return;
    }
    if (exporterWallet.balance < amount) {
        document.getElementById('status').innerText = "Insufficient balance";
        return;
    }

    // Deduct and credit
    exporterWallet.balance -= amount;
    recipients[recipientName].balance += amount * fxRate;

    document.getElementById('status').innerText =
        `Transfer Successful!\nExporter Balance: ${exporterWallet.balance}\n` +
        `Importer Balance: ${recipients[recipientName].balance}`;
}

// Simple FX function
function getFxRate(currency) {
    if (currency === 'UGX') return 33.5;
    if (currency === 'USD') return 0.0085;
    return 1; // default KES
}