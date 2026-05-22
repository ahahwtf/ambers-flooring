document.querySelector('#app').innerHTML = `
  <div style="font-family: Arial, sans-serif; color: #1f2937; line-height: 1.6; background:#ffffff;">

    <!-- HEADER -->
    <header style="background:#111827; color:white; padding:20px 40px; display:flex; justify-content:space-between; align-items:center; position:sticky; top:0; z-index:10; box-shadow:0 2px 10px rgba(0,0,0,0.2);">
      <h1 style="font-size:24px; margin:0;">Ambers Flooring</h1>
      <nav style="display:flex; gap:20px; font-size:14px;">
        <a href="#services" style="color:white; text-decoration:none;">Services</a>
        <a href="#gallery" style="color:white; text-decoration:none;">Gallery</a>
        <a href="#about" style="color:white; text-decoration:none;">About</a>
        <a href="#contact" style="color:white; text-decoration:none;">Contact</a>
      </nav>
    </header>

    <!-- HERO -->
    <section style="background:url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat; padding:120px 20px; text-align:center; position:relative;">
      <div style="position:absolute; inset:0; background:rgba(0,0,0,0.55);"></div>
      <div style="position:relative; z-index:1; color:white; max-width:900px; margin:auto;">
        <h2 style="font-size:52px; margin-bottom:20px;">Laadukkaat Lattia-asennukset</h2>
        <p style="font-size:18px; margin-bottom:30px; color:#e5e7eb;">
          Kauniit parketti-, vinyyli-, laminaatti- ja laattalattiat ammattitaidolla ja huolellisesti asennettuna.
        </p>
        <button style="padding:14px 28px; background:#c19a6b; color:white; border:none; border-radius:6px; font-size:16px; cursor:pointer; box-shadow:0 4px 10px rgba(0,0,0,0.3);">
          Pyydä Ilmainen Arvio
        </button>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="services" style="padding:80px 40px; background:#f9fafb;">
      <div style="text-align:center; margin-bottom:20px; color:#c19a6b; font-weight:bold; letter-spacing:2px;">
        QUALITY FLOORING SOLUTIONS
      </div>
      <h2 style="text-align:center; font-size:36px; margin-bottom:50px;">Lattiapalvelumme</h2>

      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:25px; max-width:1200px; margin:auto;">

        <div style="background:white; border-radius:14px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
          <img src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:200px; object-fit:cover;">
          <div style="padding:20px;">
            <h3>Parkettilattiat</h3>
            <p>Tyylikkäät parkettilattioiden asennukset ja kunnostukset pitkäkestoiseen kauneuteen.</p>
          </div>
        </div>

        <div style="background:white; border-radius:14px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
          <img src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:200px; object-fit:cover;">
          <div style="padding:20px;">
            <h3>Vinyl & Laminate</h3>
            <p>Modern, durable, and affordable flooring solutions for every room.</p>
          </div>
        </div>

        <div style="background:white; border-radius:14px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
          <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:200px; object-fit:cover;">
          <div style="padding:20px;">
            <h3>Tile Installation</h3>
            <p>Custom tile flooring for kitchens, bathrooms, and commercial spaces.</p>
          </div>
        </div>

      </div>
    </section>

    <!-- GALLERY -->
    <section id="gallery" style="padding:80px 40px; background:white;">
      <h2 style="text-align:center; font-size:36px; margin-bottom:50px;">Recent Projects</h2>

      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:18px; max-width:1200px; margin:auto;">
        <img src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:220px; object-fit:cover; border-radius:12px;">
        <img src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:220px; object-fit:cover; border-radius:12px;">
        <img src="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:220px; object-fit:cover; border-radius:12px;">
        <img src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop" style="width:100%; height:220px; object-fit:cover; border-radius:12px;">
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" style="padding:80px 40px; background:#111827; color:white; text-align:center;">
      <h2 style="font-size:36px; margin-bottom:20px;">Why Choose Ambers Flooring?</h2>
      <p style="max-width:800px; margin:auto; color:#d1d5db; font-size:17px;">
        Ambers Flooring has proudly served homeowners and businesses with high-quality flooring installation for years. Our experienced team specializes in hardwood, luxury vinyl plank, laminate, and tile flooring solutions tailored to fit every style and budget. We focus on craftsmanship, attention to detail, and customer satisfaction from start to finish.
      </p>
      <div style="display:flex; justify-content:center; gap:40px; margin-top:40px; flex-wrap:wrap;">
        <div>
          <h3 style="font-size:32px; margin:0; color:#c19a6b;">15+</h3>
          <p>Years Experience</p>
        </div>
        <div>
          <h3 style="font-size:32px; margin:0; color:#c19a6b;">500+</h3>
          <p>Projects Completed</p>
        </div>
        <div>
          <h3 style="font-size:32px; margin:0; color:#c19a6b;">100%</h3>
          <p>Customer Satisfaction</p>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" style="padding:80px 40px; background:#f9fafb;">
      <h2 style="text-align:center; font-size:36px; margin-bottom:40px;">Get In Touch</h2>

      <div style="max-width:600px; margin:auto; background:white; padding:30px; border-radius:14px; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
        <div style="display:flex; flex-direction:column; gap:15px;">
          <input placeholder="Full Name" style="padding:14px; border:1px solid #ccc; border-radius:8px; font-size:15px;">
          <input placeholder="Email Address" style="padding:14px; border:1px solid #ccc; border-radius:8px; font-size:15px;">
          <input placeholder="Phone Number" style="padding:14px; border:1px solid #ccc; border-radius:8px; font-size:15px;">
          <textarea placeholder="Tell us about your flooring project" style="padding:14px; border:1px solid #ccc; border-radius:8px; min-height:140px; font-size:15px;"></textarea>
          <button style="padding:14px; background:#c19a6b; color:white; border:none; border-radius:8px; font-size:16px; cursor:pointer;">
            Submit Request
          </button>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer style="background:#0f172a; color:#d1d5db; text-align:center; padding:30px;">
      <p style="margin:0 0 10px;">© 2026 Ambers Flooring. All rights reserved.</p>
      <p style="margin:0; font-size:14px;">Premium Residential & Commercial Flooring Services</p>
    </footer>

  </div>
`;
