
export const Sidebar = (data) => `
  <aside class="sidebar" data-sidebar>
    <div class="sidebar-info">
      <figure class="avatar-box">
        <img src="${data.avatar}" alt="${data.name} Portrait" width="80">
      </figure>

      <div class="info-content">
        <h1 class="name" title="${data.name}">${data.name}</h1>
        <p class="title">${data.title}</p>
      </div>

      <button class="info_more-btn" data-sidebar-btn>
        <span>Show Contacts</span>
        <ion-icon name="chevron-down"></ion-icon>
      </button>
    </div>

    <div class="sidebar-info_more">
      <div class="separator"></div>

      <ul class="contacts-list">
        <li class="contact-item">
          <div class="icon-box">
            <ion-icon name="mail-outline"></ion-icon>
          </div>
          <div class="contact-info">
            <p class="contact-title">Email</p>
            <a href="mailto:${data.email}" class="contact-link">${data.email}</a>
          </div>
        </li>

        <li class="contact-item">
          <div class="icon-box">
            <ion-icon name="phone-portrait-outline"></ion-icon>
          </div>
          <div class="contact-info">
            <p class="contact-title">Phone</p>
            <a href="tel:${data.phone}" class="contact-link">${data.phone}</a>
          </div>
        </li>

        <li class="contact-item">
          <div class="icon-box">
            <ion-icon name="location-outline"></ion-icon>
          </div>
          <div class="contact-info">
            <p class="contact-title">Location</p>
            <address>${data.location}</address>
          </div>
        </li>
        
        <li class="contact-item">
            <div class="icon-box">
            <style>
              .rotated-link-icon {
                display: inline-block;
                transform: rotate(45deg); /* tilt by 1 degree */
                font-size: 24px; /* adjust size as you like */
              }
            </style>

            <ion-icon name="link-outline" class="rotated-link-icon"></ion-icon>
             </div>
            <div class="contact-info">
              <p class="contact-title">LinkTree</p>
              <a href="${data.linkTree}" class="contact-link">LinkTree Profile</a>
            </div>
          </li>
      </ul>

      <div class="separator"></div>

      <ul class="social-list">
        ${data.social.map(item => `
          <li class="social-item">
            <a href="${item.url}" class="social-link" target="_blank">
              <img src="${item.icon}" alt="${item.platform}" width="24" height="24">
            </a>
          </li>
        `).join('')}
      </ul>
      
      <div class="separator"></div>
          
      <div class="resume-download-container">
        <a href="resume.html" class="resume-download-btn" target="_blank">
          <ion-icon name="document-text-outline"></ion-icon>
          <span>View Resume</span>
        </a>
      </div>
    </div>
  </aside>
`;

export const Navbar = () => `
  <nav class="navbar">
    <ul class="navbar-list">
      <li class="navbar-item">
        <button class="navbar-link active" data-nav-link>About</button>
      </li>
      <li class="navbar-item">
        <button class="navbar-link" data-nav-link>Resume</button>
      </li>
      <li class="navbar-item">
        <button class="navbar-link" data-nav-link>Portfolio</button>
      </li>
      <li class="navbar-item">
        <button class="navbar-link" data-nav-link>Blog</button>
      </li>
      <li class="navbar-item">
        <button class="navbar-link" data-nav-link>Contact</button>
      </li>
    </ul>
  </nav>
`;

export const About = (data) => `
  <article class="about active" data-page="about">
    <header>
      <h2 class="h2 article-title">About me</h2>
    </header>

    <section class="about-text">
      <p>${data.about.description}</p>
      <p>${data.about.mission}</p>
      <b>✨ Let’s Create Something Amazing Together</b>
    </section>

    <section class="service">
      <h3 class="h3 service-title">Services I Offer</h3>
      <ul class="service-list">
        ${data.services.map(service => `
          <li class="service-item">
            <div class="service-icon-box">
              <ion-icon name="${service.iconName}"></ion-icon>
            </div>
            <div class="service-content-box">
              <h4 class="h4 service-item-title">${service.title}</h4>
              <p class="service-item-text">${service.description}</p>
            </div>
          </li>
        `).join('')}
      </ul>
    </section>



    <h3 class="h3 skills-title">Skills and Technologies</h3>
    <section class="skills-technologies">
      <ul class="skills-list">
        ${data.skills.technologies.map(skill => `
          <li class="skills-item" data-skill-level="${skill.level}">${skill.name}</li>
        `).join('')}
      </ul>
    </section>
    
    <h3 class="h3 skills-title">Languages</h3>
    <section class="skills-technologies">
      <ul class="skills-list">
        ${data.skills.languages.map(lang => `
          <li class="skills-item">${lang.name} (${lang.level})</li>
        `).join('')}
      </ul>
    </section>
  </article>
`;

export const Resume = (data) => `
  <article class="resume" data-page="resume">
    <header>
      <h2 class="h2 article-title">Resume</h2>
    </header>

    <section class="timeline">
      <div class="title-wrapper">
        <div class="icon-box">
          <ion-icon name="book-outline"></ion-icon>
        </div>
        <h3 class="h3">Education</h3>
      </div>
      <ol class="timeline-list">
        ${data.education.map(edu => `
          <li class="timeline-item">
            <h4 class="h4 timeline-item-title">${edu.school}</h4>
            <span>${edu.years}</span>
            <p class="timeline-text">${edu.description}</p>
          </li>
        `).join('')}
      </ol>
    </section>

    <section class="timeline">
      <div class="title-wrapper">
        <div class="icon-box">
          <ion-icon name="book-outline"></ion-icon>
        </div>
        <h3 class="h3">Experience</h3>
      </div>
      <ol class="timeline-list">
        ${data.experience.map(exp => `
          <li class="timeline-item">
            <h4 class="h4 timeline-item-title">${exp.title}</h4>
            <span>${exp.years}</span>
            <div class="timeline-text">${exp.description}</div>
          </li>
        `).join('')}
      </ol>
    </section>



    <section class="skill">
      <h3 class="h3 skills-title">Professional Skills</h3>
      <ul class="skills-list content-card">
        ${data.skills.professionalSkills.map(skill => `
          <li class="skills-item">
            <div class="title-wrapper">
              <h5 class="h5">${skill.name}</h5>
              <data value="${skill.percentage}">${skill.percentage}%</data>
            </div>
            <div class="skill-progress-bg">
              <div class="skill-progress-fill" style="width: ${skill.percentage}%;"></div>
            </div>
          </li>
        `).join('')}
      </ul>
    </section>
    

  </article>
`;

export const Portfolio = (data) => `
  <article class="portfolio" data-page="portfolio">
    <header>
      <h2 class="h2 article-title">Projects</h2>
    </header>

    <section class="projects">
      <div class="filter-select-box">
        <button class="filter-select" data-select>
          <div class="select-value" data-selecct-value>Select category</div>
          <div class="select-icon">
            <ion-icon name="chevron-down"></ion-icon>
          </div>
        </button>
      </div>

      <ul class="project-list">
        ${data.projects.map(project => `
          <li class="project-item active" data-filter-item data-category="${project.category}">
            <figure class="project-img">
              <img src="${project.image}" alt="${project.title}" loading="lazy">
              <div class="project-overlay">
                <div class="project-buttons">
                  <a href="${project.link}" class="btn btn-view-code" target="_blank">View Code</a>
                </div>
              </div>
            </figure>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-category">${project.category}</p>
            <div class="project-description">
              <p>${project.description}</p>
            </div>
          </li>
        `).join('')}
      </ul>
    </section>
  </article>
`;

export const Blog = (data) => `
  <article class="blog" data-page="blog">
    <header>
      <h2 class="h2 article-title">Blogs <b style="color: var(--orange-yellow-crayola); font-size: 16px;">From LinkedIn</b></h2>
    </header>

    <section class="blog-posts">
      <ul class="blog-posts-list">
        ${data.blogs.map(blog => `
          <li class="blog-post-item">
            <div class="linkedin-embed-container">
              <div class="linkedin-embed-placeholder" data-linkedin-id="${blog.linkedinId}">
                <img src="./assets/images/linkedin.png" alt="LinkedIn Logo" class="linkedin-logo">
                <h3 class="linkedin-embed-title">${blog.title}</h3>
                <p class="linkedin-embed-desc">${blog.description}</p>
                <button class="linkedin-load-btn" onclick="loadLinkedInEmbed(this)">
                  <ion-icon name="logo-linkedin"></ion-icon>
                  Load LinkedIn Post
                </button>
              </div>
              <iframe class="blog-banner-box linkedin-embed" data-src="${blog.embedUrl}" allowfullscreen title="Embedded post"></iframe>
            </div>
            
            <div class="blog-content">
              <div class="blog-meta">
                <p class="blog-category">${blog.category}</p>
                <span class="dot"></span>
              </div>
              <h3 class="h3 blog-item-title">${blog.title}</h3>
              <p class="blog-text">${blog.description}</p>
            </div>
          </li>
        `).join('')}
      </ul>
    </section>
  </article>
`;

export const Contact = () => `
  <article class="contact" data-page="contact">
    <header>
      <h2 class="h2 article-title">Contact</h2>
    </header>

    <section class="contact-form">
      <h3 class="h3 form-title">Contact Form</h3>
      <form action="https://formspree.io/f/xnnvjydl" method="POST" class="form" data-form>
        <div class="input-wrapper">
          <input type="text" id="fullname" name="fullname" class="form-input" placeholder="Full Name" required data-form-input aria-label="Full Name">
          <input type="email" id="email" name="email" class="form-input" placeholder="Email address" required data-form-input aria-label="Email address">
        </div>
    
        <textarea id="message" name="message" class="form-input" placeholder="Your Message" required data-form-input aria-label="Your Message"></textarea>
    
        <button class="form-btn" type="submit" data-form-btn>
          <ion-icon name="paper-plane"></ion-icon>
          <span>Send Message</span>
        </button>
      </form>
    </section>
  </article>
`;
