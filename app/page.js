
export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ color: "#1e3a8a" }}>ANR Rent & Travel</h1>
      <p>Rental Mobil & Travel Terpercaya di Bandung</p>

      <h2 style={{ marginTop: "40px" }}>Price List</h2>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}>
        <thead style={{ background: "#1e3a8a", color: "white" }}>
          <tr>
            <th>Tipe Mobil</th>
            <th>Harga / Hari</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Avanza/Xenia TSS</td><td>Rp.450.000</td></tr>
          <tr><td>Innova Reborn</td><td>Rp.650.000</td></tr>
          <tr><td>Pajero/Fortuner</td><td>Rp.1.200.000</td></tr>
          <tr><td>Brio</td><td>Rp.375.000</td></tr>
        </tbody>
      </table>

      <div style={{ marginTop: "40px" }}>
        <a 
          href="https://wa.me/6285318149298?text=Halo%20ANR%20Rent%20%26%20Travel,%20saya%20ingin%20booking%20mobil."
          target="_blank"
          style={{
            background: "#25D366",
            color: "white",
            padding: "15px 25px",
            textDecoration: "none",
            borderRadius: "8px"
          }}
        >
          Chat WhatsApp
        </a>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>Formulir Booking</h2>
        <iframe
          src="https://docs.google.com/forms/d/e/FBUvwfXPSdzxk48x6/viewform?embedded=true"
          width="100%"
          height="800"
        >
          Loading…
        </iframe>
      </div>

      <div style={{ marginTop: "40px" }}>
        <p><strong>Telepon:</strong> 085318149298</p>
        <p><strong>Email:</strong> autorentcarbandung@gmail.com</p>
      </div>
    </div>
  );
}
