/* ========================================
   TAMPILAN EMAIL PESAN MASUK
   pakai tabel + gaya inline supaya rapi di Gmail, Outlook, dan HP
======================================== */

// supaya isi pesan tidak bisa menyisipkan kode HTML ke email
function escape(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";

function row(label, value) {
  return `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #ececee;width:96px;vertical-align:top;font:600 11px ${FONT};letter-spacing:.14em;text-transform:uppercase;color:#8a8a90">${label}</td>
      <td style="padding:14px 0;border-bottom:1px solid #ececee;vertical-align:top;font:15px/1.5 ${FONT};color:#0a0a0c">${value}</td>
    </tr>`;
}

export function buildEmail({ name, email, message, site }) {
  const safeName = escape(name);
  const safeEmail = escape(email);
  const safeMessage = escape(message).replace(/\n/g, "<br>");
  const firstName = escape(name.split(/\s+/)[0]);

  const time = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    "Re: Pesan dari portfolio"
  )}`;

  const html = `<!doctype html>
<html lang="id">
<body style="margin:0;padding:0;background:#f2f2f4">
  <div style="display:none;max-height:0;overflow:hidden">${safeName}: ${escape(message.slice(0, 90))}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f4">
    <tr>
      <td align="center" style="padding:32px 14px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">

          <!-- kepala -->
          <tr>
            <td style="background:#0a0a0c;padding:26px 32px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font:700 20px ${FONT};letter-spacing:.08em;color:#e4e4e6">MT</td>
                  <td align="right" style="font:600 10px ${FONT};letter-spacing:.24em;text-transform:uppercase;color:#77777e">Portfolio · Contact</td>
                </tr>
              </table>
              <p style="margin:26px 0 0;font:700 26px/1.2 ${FONT};letter-spacing:.01em;text-transform:uppercase;color:#ffffff">Pesan <span style="color:#77777e">baru</span></p>
              <p style="margin:8px 0 0;font:13px ${FONT};color:#9a9a9e">${time} WIB</p>
            </td>
          </tr>

          <!-- data pengirim -->
          <tr>
            <td style="padding:12px 32px 0">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${row("Nama", safeName)}
                ${row("Email", `<a href="mailto:${safeEmail}" style="color:#0a0a0c;text-decoration:underline">${safeEmail}</a>`)}
              </table>
            </td>
          </tr>

          <!-- isi pesan -->
          <tr>
            <td style="padding:24px 32px 0">
              <p style="margin:0 0 10px;font:600 11px ${FONT};letter-spacing:.14em;text-transform:uppercase;color:#8a8a90">Pesan</p>
              <div style="padding:18px 20px;background:#f6f6f7;border-left:3px solid #0a0a0c;border-radius:4px;font:15px/1.7 ${FONT};color:#1c1c21">${safeMessage}</div>
            </td>
          </tr>

          <!-- tombol balas -->
          <tr>
            <td style="padding:28px 32px 32px">
              <a href="${reply}" style="display:inline-block;padding:13px 26px;background:#0a0a0c;border-radius:999px;font:600 11px ${FONT};letter-spacing:.14em;text-transform:uppercase;color:#ffffff;text-decoration:none">Balas ke ${firstName} &nbsp;↗</a>
              <p style="margin:14px 0 0;font:12px/1.6 ${FONT};color:#8a8a90">Atau klik <b>Balas</b> di aplikasi email, balasan langsung terkirim ke ${safeEmail}.</p>
            </td>
          </tr>

          <!-- kaki -->
          <tr>
            <td style="padding:18px 32px;border-top:1px solid #ececee;font:11px ${FONT};letter-spacing:.06em;color:#a5a5aa">
              Dikirim dari form kontak <a href="https://${site}" style="color:#77777e;text-decoration:none">${site}</a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `Pesan baru dari portfolio (${time} WIB)

Nama  : ${name}
Email : ${email}

${message}

Balas email ini untuk langsung membalas ke ${email}.
${site}`;

  return { html, text };
}