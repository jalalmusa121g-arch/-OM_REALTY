
const WHATSAPP_NUMBER = "2348000000000";
// Replace with the client's real WhatsApp number before launch.

const apartments = [
  {name:"The Grand Residence",type:"2 Bedroom Apartment",location:"Abuja, Nigeria",price:120000,guests:4,beds:2,baths:2,description:"A sophisticated residence featuring elegant interiors, generous living space and a relaxing atmosphere.",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",images:["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"]},
  {name:"The Ivory Suite",type:"1 Bedroom Apartment",location:"Abuja, Nigeria",price:85000,guests:2,beds:1,baths:1,description:"A beautiful private suite with modern finishes, comfortable furnishings and a welcoming atmosphere.",image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85",images:["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=85","https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"]},
  {name:"The Royal Haven",type:"3 Bedroom Apartment",location:"Abuja, Nigeria",price:180000,guests:6,beds:3,baths:3,description:"An impressive spacious home designed for guests who appreciate comfort, privacy and refined living.",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85",images:["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"]},
  {name:"The Minimalist",type:"Studio Apartment",location:"Abuja, Nigeria",price:55000,guests:2,beds:1,baths:1,description:"A stylish, thoughtfully arranged studio offering a peaceful retreat with modern comfort.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85",images:["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=85"]},
  {name:"The Emerald Residence",type:"2 Bedroom Apartment",location:"Abuja, Nigeria",price:135000,guests:4,beds:2,baths:2,description:"Contemporary interiors and beautiful living spaces combine to create a premium home away from home.",image:"https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1100&q=85",images:["https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1100&q=85","https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"]},
  {name:"The Serenity Suite",type:"1 Bedroom Apartment",location:"Abuja, Nigeria",price:90000,guests:2,beds:1,baths:1,description:"A calm and inviting space with elegant finishes, designed for a relaxing and memorable stay.",image:"https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1100&q=85",images:["https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1100&q=85","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"]}
];

const money = n => "₦" + Number(n).toLocaleString("en-NG");

function openApartment(index){
  const a = apartments[index];
  const modal = document.getElementById("apartmentModal");
  document.getElementById("modalDetails").innerHTML = `
    <div class="modal-gallery">
      <img src="${a.images[0]}" alt="${a.name}">
      <img src="${a.images[1]}" alt="${a.name} interior">
      <img src="${a.images[2]}" alt="${a.name} interior">
    </div>
    <div class="modal-body">
      <span class="eyebrow">${a.type.toUpperCase()}</span>
      <h2>${a.name}</h2>
      <p>📍 ${a.location}</p>
      <div class="modal-meta">
        <span>🛏 ${a.beds} Bedrooms</span>
        <span>🚿 ${a.baths} Bathrooms</span>
        <span>👥 Up to ${a.guests} Guests</span>
      </div>
      <p>${a.description}</p>
      <div class="modal-price">${money(a.price)} <small style="font-size:12px;color:#777">/ night</small></div>
      <div class="modal-booking">
        <h3>Book This Apartment</h3>
        <div class="booking-grid">
          <label>Full Name<input id="guestName" placeholder="Enter your name"></label>
          <label>Phone Number<input id="guestPhone" type="tel" placeholder="Your phone number"></label>
          <label>Check-in<input id="bookingIn" type="date"></label>
          <label>Check-out<input id="bookingOut" type="date"></label>
          <label class="full">Number of Guests<select id="bookingGuests">${Array.from({length:a.guests},(_,i)=>`<option value="${i+1}">${i+1} Guest${i?"s":""}</option>`).join("")}</select></label>
        </div>
        <button class="btn btn-dark booking-submit" onclick="submitBooking(${index})">Continue to WhatsApp ↗</button>
        <p style="margin-top:12px;font-size:10px">Your booking enquiry will be sent directly to our team.</p>
      </div>
    </div>`;
  modal.classList.add("open");
  document.body.style.overflow="hidden";
  const today=new Date().toISOString().split("T")[0];
  document.getElementById("bookingIn").min=today;
  document.getElementById("bookingOut").min=today;
  document.getElementById("bookingIn").addEventListener("change",e=>{
    document.getElementById("bookingOut").min=e.target.value;
  });
}

function closeApartment(){
  document.getElementById("apartmentModal").classList.remove("open");
  document.body.style.overflow="";
}

function submitBooking(index){
  const a=apartments[index];
  const name=document.getElementById("guestName").value.trim();
  const phone=document.getElementById("guestPhone").value.trim();
  const checkin=document.getElementById("bookingIn").value;
  const checkout=document.getElementById("bookingOut").value;
  const guests=document.getElementById("bookingGuests").value;

  if(!name||!phone||!checkin||!checkout){
    alert("Please complete all booking details.");
    return;
  }
  if(new Date(checkout)<=new Date(checkin)){
    alert("Check-out must be after check-in.");
    return;
  }
  const nights=Math.round((new Date(checkout)-new Date(checkin))/86400000);
  const total=nights*a.price;
  const message=`Hello Ama Luxe Management! I would like to enquire about booking:\n\nApartment: ${a.name}\nType: ${a.type}\nGuest name: ${name}\nPhone: ${phone}\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}\nNights: ${nights}\nEstimated accommodation total: ${money(total)}\n\nPlease confirm availability and booking details.`;
  window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank");
}

function contactWhatsApp(){
  const message="Hello Ama Luxe Management! I would like to make an enquiry about your services.";
  window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank");
}

document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
    button.classList.add("active");
    const filter=button.dataset.filter;
    document.querySelectorAll(".property-card").forEach(card=>{
      card.style.display=(filter==="all"||card.dataset.type===filter)?"":"none";
    });
  });
});

function searchApartments(){
  const checkin=document.getElementById("searchCheckin").value;
  const checkout=document.getElementById("searchCheckout").value;
  if(checkin&&checkout&&new Date(checkout)<=new Date(checkin)){
    alert("Please choose a check-out date after check-in.");
    return;
  }
  document.getElementById("apartments").scrollIntoView({behavior:"smooth"});
}

document.querySelectorAll(".heart").forEach(button=>{
  button.addEventListener("click",()=>{
    button.classList.toggle("saved");
    button.textContent=button.classList.contains("saved")?"♥":"♡";
  });
});

document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("navigation").classList.toggle("show");
});
document.querySelectorAll("#navigation a").forEach(link=>{
  link.addEventListener("click",()=>{
    document.getElementById("navigation").classList.remove("show");
  });
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.addEventListener("keydown",e=>{
  if(e.key==="Escape")closeApartment();
});
