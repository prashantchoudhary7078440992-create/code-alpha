// Monument data with direct links to images and information
const monuments = [
    {
        id: 1,
        name: "Taj Mahal",
        location: "Agra, Uttar Pradesh",
        description: "A magnificent white marble mausoleum built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Taj_Mahal_2%2C_Agra%2C_India.jpg/1200px-Taj_Mahal_2%2C_Agra%2C_India.jpg",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Taj_Mahal",
        googleImagesUrl: "https://www.google.com/search?q=Taj+Mahal+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Taj+Mahal+history+information",
        builtYear: "1632-1653",
        architect: "Ustad Ahmad Lahauri"
    },
    {
        id: 2,
        name: "Red Fort",
        location: "Delhi",
        description: "A historic fort complex that served as the main residence of the Mughal emperors for nearly 200 years.",
        image: "https://lp-cms-production.imgix.net/2025-04/shutterstock418380280.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Red_Fort",
        googleImagesUrl: "https://www.google.com/search?q=Red+Fort+Delhi+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Red+Fort+Delhi+history+information",
        builtYear: "1639-1648",
        architect: "Ustad Ahmad Lahauri"
    },
    {
        id: 3,
        name: "Qutub Minar",
        location: "Delhi",
        description: "A 73-meter tall minaret built in the early 13th century, representing the beginning of Muslim rule in India.",
        image: "https://cdn-ijnhp.nitrocdn.com/pywIAllcUPgoWDXtkiXtBgvTOSromKIg/assets/images/optimized/rev-5794eaa/www.jaypeehotels.com/blog/wp-content/uploads/2023/11/Blog-5.jpg",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Qutb_Minar",
        googleImagesUrl: "https://www.google.com/search?q=Qutub+Minar+Delhi+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Qutub+Minar+history+information",
        builtYear: "1192-1220",
        architect: "Qutb-ud-din Aibak"
    },
    {
        id: 4,
        name: "Gateway of India",
        location: "Mumbai, Maharashtra",
        description: "An arch monument built during the British Raj, symbolizing the grandeur of the British Empire in India.",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/gateway-of-india-mumbai-maharashtra-2-attr-hero?qlt=82&ts=1742162842869",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Gateway_of_India",
        googleImagesUrl: "https://www.google.com/search?q=Gateway+of+India+Mumbai+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Gateway+of+India+Mumbai+history+information",
        builtYear: "1911-1924",
        architect: "George Wittet"
    },
    {
        id: 5,
        name: "Hawa Mahal",
        location: "Jaipur, Rajasthan",
        description: "The 'Palace of Winds' - a five-story palace with 953 small windows, designed for royal women to observe street festivals.",
        image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1000&q=80",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Hawa_Mahal",
        googleImagesUrl: "https://www.google.com/search?q=Hawa+Mahal+Jaipur+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Hawa+Mahal+Jaipur+history+information",
        builtYear: "1799",
        architect: "Lal Chand Ustad"
    },
    {
        id: 6,
        name: "Golden Temple",
        location: "Amritsar, Punjab",
        description: "The holiest Gurdwara of Sikhism, known for its stunning golden dome and peaceful atmosphere.",
        image: "https://static.toiimg.com/thumb/65022743.cms?resizemode=75&width=1200&height=900",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Golden_Temple",
        googleImagesUrl: "https://www.google.com/search?q=Golden+Temple+Amritsar+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Golden+Temple+Amritsar+history+information",
        builtYear: "1581-1604",
        architect: "Guru Arjan"
    },
    {
        id: 7,
        name: "Khajuraho Temples",
        location: "Khajuraho, Madhya Pradesh",
        description: "A group of Hindu and Jain temples famous for their intricate sculptures and architectural excellence.",
        image: "https://www.tusktravel.com/blog/wp-content/uploads/2022/05/kandariya-mahadeva-temple-khajuraho.jpg",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Khajuraho_Group_of_Monuments",
        googleImagesUrl: "https://www.google.com/search?q=Khajuraho+temples+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Khajuraho+temples+history+information",
        builtYear: "950-1050",
        architect: "Chandela Dynasty"
    },
    {
        id: 8,
        name: "Ajanta Caves",
        location: "Aurangabad, Maharashtra",
        description: "Ancient Buddhist cave monuments dating back to the 2nd century BCE, famous for their paintings and sculptures.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-muQCpeQoU3hfBs3tvOyU_ELBFuQz2L8KzA&s",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Ajanta_Caves",
        googleImagesUrl: "https://www.google.com/search?q=Ajanta+Caves+images&tbm=isch",
        googleInfoUrl: "https://www.google.com/search?q=Ajanta+Caves+history+information",
        builtYear: "2nd century BCE - 6th century CE",
        architect: "Various Buddhist monks"
    }
];

let currentMonument = null;

// Distance data for monuments
const monumentDistances = {
    'taj-mahal': {
        name: 'Taj Mahal',
        location: 'Agra, Uttar Pradesh',
        distances: [
            { type: 'Airport', name: 'Agra Airport (AGR)', distance: '8 km', time: '15 mins' },
            { type: 'Railway', name: 'Agra Cantt Railway Station', distance: '6 km', time: '12 mins' },
            { type: 'Railway', name: 'Agra Fort Railway Station', distance: '3 km', time: '8 mins' }
        ]
    },
    'red-fort': {
        name: 'Red Fort',
        location: 'Delhi',
        distances: [
            { type: 'Airport', name: 'Indira Gandhi International Airport (DEL)', distance: '18 km', time: '45 mins' },
            { type: 'Railway', name: 'New Delhi Railway Station', distance: '3 km', time: '10 mins' },
            { type: 'Railway', name: 'Old Delhi Railway Station', distance: '2 km', time: '8 mins' }
        ]
    },
    'qutub-minar': {
        name: 'Qutub Minar',
        location: 'Delhi',
        distances: [
            { type: 'Airport', name: 'Indira Gandhi International Airport (DEL)', distance: '15 km', time: '35 mins' },
            { type: 'Railway', name: 'New Delhi Railway Station', distance: '12 km', time: '25 mins' },
            { type: 'Railway', name: 'Hazrat Nizamuddin Railway Station', distance: '8 km', time: '20 mins' }
        ]
    },
    'gateway-india': {
        name: 'Gateway of India',
        location: 'Mumbai, Maharashtra',
        distances: [
            { type: 'Airport', name: 'Chhatrapati Shivaji Maharaj International Airport (BOM)', distance: '22 km', time: '50 mins' },
            { type: 'Railway', name: 'Chhatrapati Shivaji Terminus (CST)', distance: '1 km', time: '5 mins' },
            { type: 'Railway', name: 'Mumbai Central Railway Station', distance: '8 km', time: '20 mins' }
        ]
    },
    'hawa-mahal': {
        name: 'Hawa Mahal',
        location: 'Jaipur, Rajasthan',
        distances: [
            { type: 'Airport', name: 'Jaipur International Airport (JAI)', distance: '12 km', time: '25 mins' },
            { type: 'Railway', name: 'Jaipur Railway Station', distance: '4 km', time: '12 mins' },
            { type: 'Railway', name: 'Gandhinagar Railway Station', distance: '6 km', time: '15 mins' }
        ]
    },
    'golden-temple': {
        name: 'Golden Temple',
        location: 'Amritsar, Punjab',
        distances: [
            { type: 'Airport', name: 'Sri Guru Ram Dass Jee International Airport (ATQ)', distance: '11 km', time: '20 mins' },
            { type: 'Railway', name: 'Amritsar Railway Station', distance: '2 km', time: '6 mins' },
            { type: 'Railway', name: 'Amritsar Cantt Railway Station', distance: '3 km', time: '8 mins' }
        ]
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadMonuments();
    setupEventListeners();
    setupNavigation();
});

// Load monuments into the grid
function loadMonuments() {
    const monumentsGrid = document.getElementById('monumentsGrid');
    monumentsGrid.innerHTML = '';

    monuments.forEach(monument => {
        const monumentCard = createMonumentCard(monument);
        monumentsGrid.appendChild(monumentCard);
    });
}

// Create monument card element
function createMonumentCard(monument) {
    const card = document.createElement('div');
    card.className = 'monument-card';
    card.innerHTML = `
        <a class="monument-image-link" href="${monument.googleImagesUrl}" target="_blank" aria-label="Open images of ${monument.name}">
            <div class="monument-image" style="background-image: url('${monument.image}')">
                <span class="monument-name-overlay">${monument.name}</span>
            </div>
        </a>
        <div class="monument-info">
            <h3>${monument.name}</h3>
            <p class="location"><i class="fas fa-map-marker-alt"></i> ${monument.location}</p>
            <p>${monument.description}</p>
            <div class="link-buttons">
                <a href="${monument.wikipediaUrl}" target="_blank" class="link-button wikipedia">
                    <i class="fas fa-book"></i> Wikipedia
                </a>
                <a href="${monument.googleImagesUrl}" target="_blank" class="link-button images">
                    <i class="fas fa-images"></i> Images
                </a>
                <a href="${monument.googleInfoUrl}" target="_blank" class="link-button info">
                    <i class="fas fa-info-circle"></i> More Info
                </a>
            </div>
        </div>
    `;
    return card;
}

// Distance modal functions
function showDistance(monumentId) {
    console.log('showDistance called with:', monumentId);
    const monumentData = monumentDistances[monumentId];
    if (!monumentData) {
        console.log('No monument data found for:', monumentId);
        return;
    }

    const modal = document.getElementById('distanceModal');
    const modalTitle = document.getElementById('distanceModalTitle');
    const distanceContent = document.getElementById('distanceContent');
    
    console.log('Modal elements found:', { modal, modalTitle, distanceContent });
    
    if (!modal || !modalTitle || !distanceContent) {
        console.error('Modal elements not found!');
        return;
    }

    modalTitle.textContent = `${monumentData.name} - Distance Information`;
    
    let content = `
        <div class="monument-info-header">
            <h4>${monumentData.name}</h4>
            <p class="location"><i class="fas fa-map-marker-alt"></i> ${monumentData.location}</p>
        </div>
        <div class="distance-list">
    `;

    monumentData.distances.forEach(distance => {
        const icon = distance.type === 'Airport' ? 'fas fa-plane' : 'fas fa-train';
        content += `
            <div class="distance-item">
                <div class="distance-icon">
                    <i class="${icon}"></i>
                </div>
                <div class="distance-details">
                    <h5>${distance.name}</h5>
                    <div class="distance-metrics">
                        <span class="distance"><i class="fas fa-route"></i> ${distance.distance}</span>
                        <span class="time"><i class="fas fa-clock"></i> ${distance.time}</span>
                    </div>
                </div>
            </div>
        `;
    });

    content += `
        </div>
        <div class="distance-footer">
            <p><i class="fas fa-info-circle"></i> Times are approximate and may vary based on traffic conditions</p>
        </div>
    `;

    distanceContent.innerHTML = content;
    modal.style.display = 'block';
    
    // Fallback alert if modal doesn't show
    setTimeout(() => {
        if (modal.style.display !== 'block') {
            alert(`Distance Information for ${monumentData.name}:\n\n` + 
                  monumentData.distances.map(d => `${d.name}: ${d.distance} (${d.time})`).join('\n'));
        }
    }, 100);
}

function closeDistanceModal() {
    const modal = document.getElementById('distanceModal');
    modal.style.display = 'none';
}

// Direct link functions (no longer needed with QR codes removed)

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', filterMonuments);

    // Distance modal close functionality
    const distanceModal = document.getElementById('distanceModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = closeDistanceModal;
    window.onclick = function(event) {
        if (event.target === distanceModal) {
            closeDistanceModal();
        }
    };

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Filter monuments based on search
function filterMonuments() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const monumentCards = document.querySelectorAll('.monument-card');
    
    monumentCards.forEach(card => {
        const monumentName = card.querySelector('h3').textContent.toLowerCase();
        const monumentLocation = card.querySelector('.location').textContent.toLowerCase();
        
        if (monumentName.includes(searchTerm) || monumentLocation.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Smooth scrolling to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Setup navigation
function setupNavigation() {
    // Add smooth scrolling to all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// SOS functionality
function sendSOS() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // Create SOS message with location
            const sosMessage = `🚨 EMERGENCY SOS 🚨\n\nLocation: https://maps.google.com/?q=${lat},${lng}\n\nPlease help! I need immediate assistance.`;
            
            // Try to send SMS (works on mobile devices)
            const smsUrl = `sms:?body=${encodeURIComponent(sosMessage)}`;
            window.open(smsUrl);
            
            // Also copy to clipboard
            navigator.clipboard.writeText(sosMessage).then(() => {
                alert('SOS message copied to clipboard! Location included.');
            });
        }, function(error) {
            alert('Unable to get location. Please call emergency services directly.');
        });
    } else {
        alert('Geolocation not supported. Please call emergency services directly.');
    }
}

// Quick dial functionality
function callEmergency(number) {
    const callUrl = `tel:${number}`;
    window.open(callUrl);
}

// Add some interactive features
function addInteractiveFeatures() {
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});

// Add loading animation
function showLoadingAnimation() {
    const monumentsGrid = document.getElementById('monumentsGrid');
    monumentsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 50px;">
            <div style="display: inline-block; width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #667eea; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="margin-top: 20px; color: #666;">Loading monuments...</p>
        </div>
    `;
}

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
