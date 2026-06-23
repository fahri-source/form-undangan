    document.getElementById('simpleJsonForm').addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. MASUKKAN NOMOR WHATSAPP ANDA DI SINI (Gunakan kode negara '62')
        const nomorWhatsAppAnda = "628123456789"; 

        // 2. Ambil data dari form input
        const pDepan = document.getElementById('priaDepan').value;
        const pBelakang = document.getElementById('priaBelakang').value;
        const pPanggil = document.getElementById('priaPanggilan').value;
        const pBapak = document.getElementById('priaBapak').value;
        const pIbu = document.getElementById('priaIbu').value;

        const wDepan = document.getElementById('wanitaDepan').value;
        const wBelakang = document.getElementById('wanitaBelakang').value;
        const wPanggil = document.getElementById('wanitaPanggilan').value;
        const wBapak = document.getElementById('wanitaBapak').value;
        const wIbu = document.getElementById('wanitaIbu').value;

        const akTanggal = document.getElementById('akadTanggal').value;
        const akJam = document.getElementById('akadJam').value;
        const resTanggal = document.getElementById('resTanggal').value;
        const resJam = document.getElementById('resJam').value;
        const alamat = document.getElementById('alamatAcara').value;
        const gmapsLink = document.getElementById('linkGmaps').value;

        // 3. Bangun kembali object JSON utuh secara otomatis
        const finalJSON = {
            application: {
                name: `The wedding of ${pPanggil} & ${wPanggil}`,
                description: `The wedding of ${pPanggil} & ${wPanggil}, ${resTanggal}`,
                version: "1.0.0"
            },
            wedding: {
                akad: {
                    tanggal: akTanggal,
                    jam: akJam,
                    lokasi: "Kediaman mempelai wanita",
                    alamat: alamat,
                    gmaps: {
                        link: gmapsLink,
                        iframeSrc: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d991.3727501079445!2d106.71945762812459!3d-6.330370382891928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMTknNDkuOSJTIDEwNsKwNDMnMTEuOSJF!5e0!3m2!1sid!2sid!4v1681882927364!5m2!1sid!2sid"
                    }
                },
                resepsi: {
                    tanggal: resTanggal,
                    jam: resJam,
                    lokasi: "Kediaman mempelai wanita",
                    alamat: alamat,
                    gmaps: {
                        link: gmapsLink,
                        iframeSrc: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d991.3727501079445!2d106.71945762812459!3d-6.330370382891928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMTknNDkuOSJTIDEwNsKwNDMnMTEuOSJF!5e0!3m2!1sid!2sid!4v1681882927364!5m2!1sid!2sid"
                    }
                },
                mempelai: {
                    pria: {
                        namaDepan: pDepan,
                        namaBelakang: pBelakang,
                        namaPanggilan: pPanggil,
                        orangTua: {
                            keterangan: "Putra ketiga dari keluarga",
                            pria: pBapak,
                            wanita: pIbu
                        },
                        foto: "/assets/images/mempelai/pria.webp",
                        bg: "rgb(229, 229, 203)"
                    },
                    wanita: {
                        namaDepan: wDepan,
                        namaBelakang: wBelakang,
                        namaPanggilan: wPanggil,
                        orangTua: {
                            keterangan: "Putri pertama dari keluarga",
                            pria: wBapak,
                            wanita: wIbu
                        },
                        foto: "/assets/images/mempelai/wanita.webp",
                        bg: "rgb(213, 206, 163)"
                    }
                }
            },
            hero: {
                banner: "/assets/images/hero/banner.webp"
            },
            galeri: [
                "/assets/images/galeri/galeri-01.webp",
                "/assets/images/galeri/galeri-02.webp",
                "/assets/images/galeri/galeri-03.webp",
                "/assets/images/galeri/galeri-04.webp",
                "/assets/images/galeri/galeri-05.webp",
                "/assets/images/galeri/galeri-06.webp",
                "/assets/images/galeri/galeri-07.webp",
                "/assets/images/galeri/galeri-08.webp"
            ]
        };

        // 4. Format teks pengiriman ke WhatsApp Anda
        const jsonString = JSON.stringify(finalJSON, null, 2);
        let textPesan = `*BERKAS UPDATE VARIABEL JSON UNDANGAN*\n\n`;
        textPesan += `\`\`\`json\n${jsonString}\n\`\`\``;

        const urlWhatsApp = `https://api.whatsapp.com/send?phone=${6281287927192}&text=${encodeURIComponent(textPesan)}`;
        
        // Buka tab WhatsApp
        window.open(urlWhatsApp, '_blank');
    });