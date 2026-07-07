document.addEventListener('DOMContentLoaded', () => {
    const revealItems = document.querySelectorAll('.reveal');
    const modal = document.getElementById('bookingModal');
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');
    const assistantForm = document.getElementById('assistantForm');
    const assistantLoading = document.getElementById('assistantLoading');
    const assistantResult = document.getElementById('assistantResult');
    const hotelSearchModal = document.getElementById('hotelSearchModal');
    const hotelBookingModal = document.getElementById('hotelBookingModal');
    const hotelResults = document.getElementById('hotelResults');
    const hotelResultsCount = document.getElementById('hotelResultsCount');
    const hotelLocationFilter = document.getElementById('hotelLocationFilter');
    const hotelRatingFilter = document.getElementById('hotelRatingFilter');
    const hotelBudgetFilter = document.getElementById('hotelBudgetFilter');
    const hotelTypeFilter = document.getElementById('hotelTypeFilter');
    const hotelSortFilter = document.getElementById('hotelSortFilter');
    const hotelBookingImage = document.getElementById('hotelBookingImage');
    const hotelGalleryGrid = document.getElementById('hotelDetailGallery');
    const hotelLightbox = document.getElementById('hotelLightbox');
    const hotelLightboxImage = document.getElementById('hotelLightboxImage');
    const hotelBookingTitle = document.getElementById('hotelBookingTitle');
    const hotelBookingSummary = document.getElementById('hotelBookingSummary');
    const hotelBookingLocation = document.getElementById('hotelBookingLocation');
    const hotelBookingRating = document.getElementById('hotelBookingRating');
    const hotelBookingCategory = document.getElementById('hotelBookingCategory');
    const hotelBookingType = document.getElementById('hotelBookingType');
    const hotelBookingFeatures = document.getElementById('hotelBookingFeatures');
    const hotelBookingReviews = document.getElementById('hotelBookingReviews');
    const hotelDetailGallery = document.getElementById('hotelDetailGallery');
    const offerData = {
        'maldives-week': {
            title: 'Maldives Escape',
            summary: 'Ocean-view villas, candlelit dinners, and a private island retreat designed for relaxed luxury.',
            image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
            duration: '6 Days / 5 Nights',
            departure: 'Sep 08, 2026',
            return: 'Sep 14, 2026',
            services: ['Hotel accommodation', 'Transportation', 'Breakfast & dinner', 'Guided tours', 'Water activities'],
            originalPrice: '$3,120',
            discount: '$940',
            finalPrice: '$2,180',
            reviews: '★★★★★ 4.9/5 · 182 reviews'
        },
        'maldives': {
            title: 'Maldives Escape',
            summary: 'A tranquil paradise stay with overwater villas, crystalline water, and effortless concierge service.',
            image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
            duration: '6 Days / 5 Nights',
            departure: 'Oct 04, 2026',
            return: 'Oct 10, 2026',
            services: ['Hotel accommodation', 'Airport transfer', 'Breakfast & dinner', 'Guided tours', 'Spa access'],
            originalPrice: '$3,120',
            discount: '$940',
            finalPrice: '$2,180',
            reviews: '★★★★★ 4.9/5 · 182 reviews'
        },
        'santorini': {
            title: 'Santorini, Greece',
            summary: 'Cliffside suites with caldera sunsets, private terraces, and intimate island dining.',
            image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
            duration: '5 Days / 4 Nights',
            departure: 'Jun 22, 2026',
            return: 'Jun 27, 2026',
            services: ['Hotel accommodation', 'Transportation', 'Breakfast', 'Guided tours', 'Sunset cruise'],
            originalPrice: '$2,190',
            discount: '$550',
            finalPrice: '$1,640',
            reviews: '★★★★★ 4.8/5 · 128 reviews'
        },
        'italy': {
            title: 'Romantic Italy',
            summary: 'Historic villas, vineyard stays, and private transfers through the heart of Tuscany.',
            image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80',
            duration: '7 Days / 6 Nights',
            departure: 'May 16, 2026',
            return: 'May 23, 2026',
            services: ['Hotel accommodation', 'Private transfer', 'Breakfast', 'Guided tours', 'Cooking experience'],
            originalPrice: '$2,480',
            discount: '$500',
            finalPrice: '$1,980',
            reviews: '★★★★★ 4.9/5 · 95 reviews'
        },
        'thailand': {
            title: 'Thailand Adventure',
            summary: 'Island hopping, jungle stays, and curated local experiences with seamless hospitality.',
            image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
            duration: '8 Days / 7 Nights',
            departure: 'Nov 12, 2026',
            return: 'Nov 20, 2026',
            services: ['Hotel accommodation', 'Airport transfer', 'Breakfast', 'Guided tours', 'Adventure activities'],
            originalPrice: '$1,820',
            discount: '$360',
            finalPrice: '$1,460',
            reviews: '★★★★★ 4.7/5 · 113 reviews'
        },
        'dubai': {
            title: 'Dubai Luxury Escape',
            summary: 'Skyline suites, private desert adventures, and elevated hospitality in the city of gold.',
            image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
            duration: '5 Days / 4 Nights',
            departure: 'Dec 02, 2026',
            return: 'Dec 07, 2026',
            services: ['Hotel accommodation', 'Transportation', 'Breakfast', 'Guided tours', 'Desert safari'],
            originalPrice: '$3,140',
            discount: '$400',
            finalPrice: '$2,740',
            reviews: '★★★★★ 4.9/5 · 144 reviews'
        },
        'japan': {
            title: 'Japan Spring Tour',
            summary: 'Private ryokan stays, cherry blossom routes, and elegant city stays in timeless Japan.',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
            duration: '9 Days / 8 Nights',
            departure: 'Apr 03, 2026',
            return: 'Apr 12, 2026',
            services: ['Hotel accommodation', 'Transportation', 'Breakfast', 'Guided tours', 'Cultural experiences'],
            originalPrice: '$2,760',
            discount: '$450',
            finalPrice: '$2,310',
            reviews: '★★★★★ 4.8/5 · 157 reviews'
        }
    };

    const hotelData = [
        {
            id: 'maldives-ocean',
            name: 'Maldives Ocean Resort',
            destination: 'Maldives',
            location: 'North Ari Atoll, Maldives',
            image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            price: 620,
            rating: 5,
            reviews: '4.9/5 · 182 reviews',
            amenities: ['Pool', 'Spa', 'Restaurant', 'Beach view', 'Free WiFi', 'Room service'],
            budget: 'luxury',
            category: 'Luxury',
            type: 'Resort',
            buildingImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 4,
            recommended: true,
            summary: 'Overwater villas, ambient dining, and uninterrupted ocean views.'
        },
        {
            id: 'santorini-cliff',
            name: 'Santorini Cliff Hotel',
            destination: 'Santorini',
            location: 'Imerovigli, Santorini',
            image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
            price: 480,
            rating: 5,
            reviews: '4.8/5 · 128 reviews',
            amenities: ['Breakfast', 'Free WiFi', 'Restaurant', 'Pool', 'Spa'],
            budget: 'premium',
            category: 'Premium',
            type: 'Hotel',
            buildingImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 3,
            recommended: false,
            summary: 'Cliffside suites, sunset terraces, and a calm Aegean atmosphere.'
        },
        {
            id: 'dubai-luxury',
            name: 'Dubai Luxury Resort',
            destination: 'Dubai',
            location: 'Palm Jumeirah, Dubai',
            image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
            price: 710,
            rating: 5,
            reviews: '4.9/5 · 144 reviews',
            amenities: ['Pool', 'Spa', 'Breakfast', 'Beach view', 'Free WiFi', 'Room service'],
            budget: 'luxury',
            category: 'Luxury',
            type: 'Resort',
            buildingImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 5,
            recommended: true,
            summary: 'Skyline views, rooftop dining, and graceful urban luxury.'
        },
        {
            id: 'bali-villa',
            name: 'Bali Tropical Villa',
            destination: 'Bali',
            location: 'Ubud, Bali',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
            price: 360,
            rating: 4,
            reviews: '4.7/5 · 96 reviews',
            amenities: ['Pool', 'Free WiFi', 'Breakfast', 'Beach view', 'Room service'],
            budget: 'premium',
            category: 'Premium',
            type: 'Villa',
            buildingImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 4,
            recommended: false,
            summary: 'Garden villas, warm hospitality, and peaceful jungle mornings.'
        },
        {
            id: 'swiss-lodge',
            name: 'Swiss Mountain Lodge',
            destination: 'Swiss Alps',
            location: 'Zermatt, Switzerland',
            image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
            price: 540,
            rating: 5,
            reviews: '4.9/5 · 108 reviews',
            amenities: ['Spa', 'Breakfast', 'Beach view', 'Room service', 'Free WiFi'],
            budget: 'luxury',
            category: 'Luxury',
            type: 'Lodge',
            buildingImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 3,
            recommended: false,
            summary: 'A serene alpine retreat with panoramic views and intimate luxury.'
        },
        {
            id: 'paris-boutique',
            name: 'Paris Boutique Hotel',
            destination: 'Paris',
            location: 'Saint-Germain, Paris',
            image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
            price: 420,
            rating: 5,
            reviews: '4.8/5 · 119 reviews',
            amenities: ['Breakfast', 'Free WiFi', 'Spa', 'Restaurant', 'Room service'],
            budget: 'luxury',
            category: 'Luxury',
            type: 'Boutique',
            buildingImage: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 2,
            recommended: false,
            summary: 'Classic elegance, refined rooms, and effortless city access.'
        },
        {
            id: 'coastal-hideaway',
            name: 'Coastal Hideaway',
            destination: 'Maldives',
            location: 'Baa Atoll, Maldives',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
            price: 145,
            rating: 4,
            reviews: '4.6/5 · 88 reviews',
            amenities: ['Pool', 'Breakfast', 'Beach view', 'Free WiFi', 'Room service'],
            budget: 'budget',
            category: 'Budget',
            type: 'Hotel',
            buildingImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 2,
            recommended: false,
            summary: 'A warm and comfortable stay with easy access to the shore.'
        },
        {
            id: 'oasis-suite',
            name: 'Oasis Suite Hotel',
            destination: 'Dubai',
            location: 'JBR, Dubai',
            image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
            price: 210,
            rating: 4,
            reviews: '4.7/5 · 74 reviews',
            amenities: ['Pool', 'Breakfast', 'Free WiFi', 'Restaurant', 'Room service'],
            budget: 'premium',
            category: 'Premium',
            type: 'Hotel',
            buildingImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
            typeImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80',
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80'
            ],
            maxGuests: 4,
            recommended: false,
            summary: 'Boutique comfort with polished service and relaxed city views.'
        }
    ];

    let currentHotelSelection = null;

    const revealOnScroll = () => {
        revealItems.forEach((item) => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight - 90) {
                item.classList.add('visible');
            }
        });
    };

    const openBooking = (offerKey) => {
        const offer = offerData[offerKey];
        if (!offer) return;

        document.getElementById('bookingImage').src = offer.image;
        document.getElementById('bookingImage').alt = `${offer.title} destination`;
        document.getElementById('bookingTitle').textContent = offer.title;
        document.getElementById('bookingSummary').textContent = offer.summary;
        document.getElementById('bookingDuration').textContent = offer.duration;
        document.getElementById('bookingDeparture').textContent = offer.departure;
        document.getElementById('bookingReturn').textContent = offer.return;
        document.getElementById('bookingServices').innerHTML = offer.services.map((service) => `<li>${service}</li>`).join('');
        document.getElementById('bookingOriginalPrice').textContent = offer.originalPrice;
        document.getElementById('bookingDiscount').textContent = offer.discount;
        document.getElementById('bookingFinalPrice').textContent = offer.finalPrice;
        document.getElementById('bookingReviews').textContent = offer.reviews;

        formMessage.innerHTML = '';
        formMessage.className = 'form-message';
        bookingForm.reset();
        document.getElementById('bookingTravelers').value = '2';
        document.body.classList.add('modal-open');
        modal.classList.add('is-visible');
        modal.setAttribute('aria-hidden', 'false');
        document.getElementById('bookingName').focus();
    };

    const closeBooking = () => {
        modal.classList.remove('is-visible');
        modal.setAttribute('aria-hidden', 'true');
        if (!hotelSearchModal.classList.contains('is-visible') && !hotelBookingModal.classList.contains('is-visible')) {
            document.body.classList.remove('modal-open');
        }
    };

    const formatCurrency = (value) => `$${value.toLocaleString()}`;

    const renderHotelResults = () => {
        const location = hotelLocationFilter.value;
        const rating = hotelRatingFilter.value;
        const budget = hotelBudgetFilter.value;
        const type = hotelTypeFilter.value;
        const sort = hotelSortFilter.value;

        const filteredHotels = hotelData.filter((hotel) => {
            const locationMatch = location === 'all' || hotel.destination === location;
            const ratingMatch = rating === 'all' || hotel.rating >= Number(rating);
            const budgetMatch = budget === 'all' || hotel.budget === budget;
            const typeMatch = type === 'all' || hotel.type === type;
            return locationMatch && ratingMatch && budgetMatch && typeMatch;
        });

        const sortedHotels = [...filteredHotels].sort((a, b) => {
            if (sort === 'rating') return b.rating - a.rating;
            if (sort === 'popular') return Number(b.recommended) - Number(a.recommended) || b.rating - a.rating;
            return a.price - b.price;
        });

        hotelResults.classList.add('is-filtering');
        window.setTimeout(() => hotelResults.classList.remove('is-filtering'), 220);

        if (!sortedHotels.length) {
            hotelResults.innerHTML = '<div class="hotel-empty-state">No stays match these filters yet. Try widening your search.</div>';
            hotelResultsCount.textContent = 'Showing 0 stays';
            return;
        }

        hotelResultsCount.textContent = `Showing ${sortedHotels.length} stay${sortedHotels.length > 1 ? 's' : ''}`;
        hotelResults.innerHTML = sortedHotels.map((hotel) => `
            <article class="hotel-result-card reveal">
                ${hotel.recommended ? '<span class="hotel-badge">Recommended for you</span>' : ''}
                <img src="${hotel.typeImage || hotel.buildingImage || hotel.image}" alt="${hotel.name}">
                <div class="hotel-result-content">
                    <div class="hotel-result-top">
                        <div>
                            <div class="card-meta">
                                <span class="tag">${hotel.destination}</span>
                                <span class="rating">${'★'.repeat(hotel.rating)}</span>
                            </div>
                            <h3>${hotel.name}</h3>
                            <p>${hotel.location}</p>
                        </div>
                        <div class="hotel-review-box">${hotel.reviews}</div>
                    </div>
                    <div class="hotel-price-row">
                        <div>
                            <span class="hotel-price">${formatCurrency(hotel.price)}</span>
                            <small>per night</small>
                        </div>
                        <div>
                            <strong>${hotel.category}</strong>
                            <small>price category</small>
                        </div>
                    </div>
                    <div class="hotel-amenities">
                        ${hotel.amenities.map((amenity) => `<span>${amenity}</span>`).join('')}
                    </div>
                    <button type="button" class="btn btn-primary book-hotel" data-hotel-id="${hotel.id}">View Details</button>
                </div>
            </article>
        `).join('');

        document.querySelectorAll('.book-hotel').forEach((button) => {
            button.addEventListener('click', () => {
                openHotelGalleryModal(button.dataset.hotelId);
            });
        });
    };

    const openHotelSearchModal = () => {
        closeLightbox();
        closeHotelBookingModal();
        renderHotelResults();
        document.body.classList.add('modal-open');
        hotelSearchModal.classList.add('is-visible');
        hotelSearchModal.setAttribute('aria-hidden', 'false');
    };

    const closeHotelSearchModal = () => {
        hotelSearchModal.classList.remove('is-visible');
        hotelSearchModal.setAttribute('aria-hidden', 'true');
        if (!modal.classList.contains('is-visible') && !hotelBookingModal.classList.contains('is-visible')) {
            document.body.classList.remove('modal-open');
        }
    };

    const openHotelBookingModal = (hotelId) => {
        const hotel = hotelData.find((item) => item.id === hotelId);
        if (!hotel) return;

        currentHotelSelection = hotel;
        const detailImage = hotel.typeImage || hotel.buildingImage || hotel.image;
        hotelBookingImage.src = detailImage;
        hotelBookingImage.alt = `${hotel.name}`;
        hotelBookingTitle.textContent = hotel.name;
        hotelBookingSummary.textContent = hotel.summary;
        hotelBookingLocation.textContent = hotel.location;
        hotelBookingRating.textContent = `${'★'.repeat(hotel.rating)} ${hotel.reviews}`;
        hotelBookingCategory.textContent = hotel.category;
        hotelBookingType.textContent = hotel.type;
        hotelBookingFeatures.innerHTML = hotel.amenities.map((amenity) => `<span>${amenity}</span>`).join('');
        hotelBookingReviews.textContent = `${hotel.reviews} · ${hotel.location}`;
        hotelDetailGallery.innerHTML = [detailImage, hotel.image, hotel.typeImage || hotel.buildingImage || hotel.image].map((img) => `<img src="${img}" alt="${hotel.name}">`).join('');

        hotelSearchModal.classList.remove('is-visible');
        hotelSearchModal.setAttribute('aria-hidden', 'true');
        hotelBookingModal.classList.add('is-visible');
        hotelBookingModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    };

    const closeHotelBookingModal = () => {
        hotelBookingModal.classList.remove('is-visible');
        hotelBookingModal.setAttribute('aria-hidden', 'true');
        if (!modal.classList.contains('is-visible') && !hotelSearchModal.classList.contains('is-visible') && !hotelLightbox.classList.contains('is-visible')) {
            document.body.classList.remove('modal-open');
        }
    };

    const openLightbox = (imageSrc, altText) => {
        hotelLightboxImage.src = imageSrc;
        hotelLightboxImage.alt = altText;
        hotelLightbox.classList.add('is-visible');
        hotelLightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    };

    const closeLightbox = () => {
        hotelLightbox.classList.remove('is-visible');
        hotelLightbox.setAttribute('aria-hidden', 'true');
        if (!modal.classList.contains('is-visible') && !hotelSearchModal.classList.contains('is-visible') && !hotelBookingModal.classList.contains('is-visible')) {
            document.body.classList.remove('modal-open');
        }
    };

    const openHotelGalleryModal = (hotelId) => {
        const hotel = hotelData.find((item) => item.id === hotelId);
        if (!hotel) return;

        currentHotelSelection = hotel;
        const detailImages = hotel.gallery && hotel.gallery.length ? hotel.gallery : [hotel.typeImage || hotel.buildingImage || hotel.image];
        const detailImage = detailImages[0];
        hotelBookingImage.src = detailImage;
        hotelBookingImage.alt = `${hotel.name}`;
        hotelBookingTitle.textContent = hotel.name;
        hotelBookingSummary.textContent = hotel.summary;
        hotelBookingLocation.textContent = hotel.location;
        hotelBookingRating.textContent = `${'★'.repeat(hotel.rating)} ${hotel.reviews}`;
        hotelBookingCategory.textContent = hotel.category;
        hotelBookingType.textContent = hotel.type;
        hotelBookingFeatures.innerHTML = hotel.amenities.map((amenity) => `<span>${amenity}</span>`).join('');
        hotelBookingReviews.textContent = `${hotel.reviews} · ${hotel.location}`;
        hotelGalleryGrid.innerHTML = detailImages.map((image, index) => `
            <button type="button" class="hotel-gallery-card ${index === 0 ? 'is-active' : ''}" data-image="${image}" data-alt="${hotel.name} photo ${index + 1}">
                <img src="${image}" alt="${hotel.name} photo ${index + 1}">
            </button>
        `).join('');

        hotelBookingImage.addEventListener('click', () => {
            openLightbox(hotelBookingImage.src, hotelBookingImage.alt);
        });

        document.querySelectorAll('.hotel-gallery-card').forEach((button) => {
            button.addEventListener('click', () => {
                document.querySelectorAll('.hotel-gallery-card').forEach((card) => card.classList.remove('is-active'));
                button.classList.add('is-active');
                hotelBookingImage.src = button.dataset.image;
                hotelBookingImage.alt = button.dataset.alt;
                openLightbox(button.dataset.image, button.dataset.alt);
            });
        });

        hotelSearchModal.classList.remove('is-visible');
        hotelSearchModal.setAttribute('aria-hidden', 'true');
        hotelBookingModal.classList.add('is-visible');
        hotelBookingModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    };

    document.querySelectorAll('.view-hotel').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            openHotelGalleryModal(button.dataset.hotel);
        });
    });

    document.querySelectorAll('.book-now').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            openBooking(button.dataset.offer);
        });
    });

    document.querySelectorAll('[data-close-modal]').forEach((element) => {
        element.addEventListener('click', closeBooking);
    });

    document.querySelectorAll('[data-close-hotel-modal]').forEach((element) => {
        element.addEventListener('click', closeHotelSearchModal);
    });

    document.querySelectorAll('[data-close-hotel-booking-modal]').forEach((element) => {
        element.addEventListener('click', () => {
            closeHotelBookingModal();
            closeLightbox();
        });
    });

    document.querySelectorAll('[data-close-lightbox]').forEach((element) => {
        element.addEventListener('click', closeLightbox);
    });

    hotelSearchModal.addEventListener('click', (event) => {
        if (event.target === hotelSearchModal) {
            closeHotelSearchModal();
        }
    });

    hotelBookingModal.addEventListener('click', (event) => {
        if (event.target === hotelBookingModal) {
            closeHotelBookingModal();
        }
    });

    hotelLightbox.addEventListener('click', (event) => {
        if (event.target === hotelLightbox) {
            closeLightbox();
        }
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeBooking();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (hotelLightbox.classList.contains('is-visible')) {
                closeLightbox();
            } else if (hotelBookingModal.classList.contains('is-visible')) {
                closeHotelBookingModal();
            } else if (hotelSearchModal.classList.contains('is-visible')) {
                closeHotelSearchModal();
            } else if (modal.classList.contains('is-visible')) {
                closeBooking();
            }
        }
    });

    [hotelLocationFilter, hotelRatingFilter, hotelBudgetFilter, hotelTypeFilter, hotelSortFilter].forEach((element) => {
        element.addEventListener('change', renderHotelResults);
    });

    document.querySelectorAll('.budget-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.budget-chip').forEach((item) => item.classList.remove('is-active'));
            chip.classList.add('is-active');
            hotelBudgetFilter.value = chip.dataset.budget;
            renderHotelResults();
        });
    });

    assistantForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const destination = document.getElementById('assistantDestination').value.trim();
        const budget = document.getElementById('assistantBudget').value.trim();
        const dates = document.getElementById('assistantDates').value.trim();
        const travelers = document.getElementById('assistantTravelers').value;
        const style = document.getElementById('assistantStyle').value;

        assistantLoading.style.display = 'flex';
        assistantResult.textContent = 'Crafting a refined itinerary...';

        window.setTimeout(() => {
            assistantLoading.style.display = 'none';
            assistantResult.innerHTML = `
                <strong>Recommended destinations:</strong> ${destination || 'Mediterranean coast'}, Santorini, and the Algarve.<br>
                <strong>Suggested package:</strong> ${style.toLowerCase()} stay with private transfers, curated dining, and ocean-view suites.<br>
                <strong>Estimated budget:</strong> ${budget || '$3,000'} for ${travelers || '2'} travelers.<br>
                <strong>Best timing:</strong> ${dates || 'Next season'} for a calm, elegant escape.
            `;
        }, 1200);
    });

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('bookingName').value.trim();
        const email = document.getElementById('bookingEmail').value.trim();
        const phone = document.getElementById('bookingPhone').value.trim();
        const country = document.getElementById('bookingCountry').value.trim();
        const travelers = document.getElementById('bookingTravelers').value;
        const date = document.getElementById('bookingDate').value;
        const room = document.getElementById('bookingRoom').value;
        const terms = document.getElementById('bookingTerms').checked;

        const errors = [];

        if (!name) errors.push('Please enter your full name.');
        if (!/\S+@\S+\.\S+/.test(email)) errors.push('Please provide a valid email address.');
        if (phone.length < 7) errors.push('Please provide a valid phone number.');
        if (!country) errors.push('Please select your country.');
        if (!travelers || Number(travelers) < 1) errors.push('Please choose at least one traveler.');
        if (!date) errors.push('Please choose a preferred travel date.');
        if (!room) errors.push('Please choose a room type.');
        if (!terms) errors.push('Please accept the Terms & Conditions.');

        if (errors.length) {
            formMessage.className = 'form-message error';
            formMessage.innerHTML = `<strong>Please fix the following:</strong><br>${errors.join('<br>')}`;
            return;
        }

        const reference = `BHT-${Math.floor(10000 + Math.random() * 90000)}`;
        const selectedTrip = document.getElementById('bookingTitle').textContent;
        const selectedPrice = document.getElementById('bookingFinalPrice').textContent;

        formMessage.className = 'form-message success';
        formMessage.innerHTML = `
            <strong>Booking confirmed!</strong><br>
            Reference: <strong>${reference}</strong><br>
            Trip: ${selectedTrip}<br>
            Total: ${selectedPrice}
        `;
        bookingForm.reset();
        document.getElementById('bookingTravelers').value = '2';
    });

    renderHotelResults();
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll, { passive: true });
});