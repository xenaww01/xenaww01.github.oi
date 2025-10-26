const editPassword = "nayaka666";

function enableEdit() {
  const input = prompt("Masukkan password edit:");
  if (input === editPassword) {
    document.body.contentEditable = true;
    alert("✅ Mode edit aktif — kamu bisa ubah teks di halaman ini!");
  } else {
    alert("❌ Password salah!");
  }
}
