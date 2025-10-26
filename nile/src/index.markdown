<div class="container">
    <h1>Cross-Border Trader App</h1>

    <!-- Login Section -->
    <section id="login">
        <h2>Login / KYC</h2>
        <input type="text" id="username" placeholder="Username">
        <input type="password" id="password" placeholder="Password">
        <button onclick="login()">Login</button>
    </section>

    <!-- Transfer Section -->
    <section id="transfer">
        <h2>Transfer Funds</h2>
        <input type="text" id="recipient" placeholder="Recipient Wallet">
        <input type="number" id="amount" placeholder="Amount">
        <input type="text" id="currency" placeholder="Recipient Currency">
        <button onclick="transfer()">Send</button>
    </section>

    <div id="status"></div>
</div>