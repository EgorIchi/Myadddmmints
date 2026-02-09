async function loadApartments() {
    try {
        const response = await fetch('apartments.json');
        const apartments = await response.json();
        displayApartments(apartments);
    } catch (error) {
       console.log(String.toString(error))
    }
}

function displayApartments(apartments) {
    const container = document.getElementById('apartments-container');
    
    apartments.forEach(apt => {
       console.log(apt.area);
    });
}

// Загружаем при загрузке страницы
document.addEventListener('DOMContentLoaded', loadApartments);