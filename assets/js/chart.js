const ctx = document.getElementById('minatChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: [
      'UKM Olahraga',
      'UKM PIQSI',
      'UKM Karawitan',
      'UKK Pramuka',
      'UKM Teater Didik',
      'UKM Faktapala',
      'UKM Senru',
      'UKM EASA',
      'UKM Master',
      'UKM Pencak Silat',
      'UKM KSIK',
      'UKM KOPMA',
      'UKM Shorinji Kempo',
      'UKM Obsesi',
      'UKM Padus',
      'UKK KSR'
    ],
    datasets: [{
      label: 'Jumlah Peminat',
      data: [120, 90, 75, 110, 95, 60, 85, 70, 50, 80, 55, 65, 40, 45, 35, 100],
      backgroundColor: '#0077ffff',
      borderColor: '#0077ffff',
      borderWidth: 1,
      borderRadius: 6
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Jumlah Mahasiswa' } },
      x: { ticks: { autoSkip: false, maxRotation: 45, minRotation: 45 } }
    },
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Grafik Minat Mahasiswa terhadap UKM & UKK UIN SAIZU Purwokerto' }
    }
  }
});
