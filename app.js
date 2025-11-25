// Theme Management
const initTheme = () => {
  const savedTheme = localStorage.getItem("theme");
  if (
    savedTheme === "dark" ||
    (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    document.documentElement.classList.add("dark");
  }
};

const toggleTheme = () => {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
};

// Initialize theme
initTheme();
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

const defaultStyles = {
  nameFontSize: 32,
  titleFontSize: 12,
  sectionFontSize: 12,
  bodyFontSize: 10,
  nameColor: "#111827",
  mainTextColor: "#374151",
  sidebarTextColor: "#374151",
  marginTop: 0,
  marginRight: 0,
  marginBottom: 0,
  marginLeft: 0,
  paddingTop: 24,
  paddingRight: 24,
  paddingBottom: 24,
  paddingLeft: 16,
};

let resumeData = {
  fullName: "",
  jobTitle: "",
  objective: "", // New objective field
  email: "",
  phone: "",
  location: "",
  website: "",
  skills: [{ name: "", percentage: 70 }], // Skills now have name and percentage
  certificates: [{ title: "", year: "" }], // New certificates array
  experience: [{ title: "", company: "", start: "", end: "", description: "" }],
  education: [{ level: "Primary", school: "", course: "", start: "", end: "" }], // Education with level
  references: [{ name: "", company: "", phone: "", email: "" }], // Added references array
  photo: "",
  template: "plain",
  primaryColor: "#2563eb",
  accentColor: "#1e40af",
  styles: { ...defaultStyles },
};

// Load saved data
const loadSavedData = () => {
  const saved = localStorage.getItem("resumeData");
  if (saved) {
    resumeData = JSON.parse(saved);
    // Ensure backward compatibility for new fields
    if (!resumeData.objective) {
      resumeData.objective = "";
    }
    if (!resumeData.certificates) {
      resumeData.certificates = [{ title: "", year: "" }];
    }
    if (!resumeData.references) {
      resumeData.references = [{ name: "", company: "", phone: "", email: "" }];
    }
    // Convert old skills format to new format with percentage
    if (resumeData.skills && typeof resumeData.skills[0] === "string") {
      resumeData.skills = resumeData.skills.map((skill) => ({
        name: skill,
        percentage: 70,
      }));
    }
    // Ensure education has level field
    if (resumeData.education && !resumeData.education[0].level) {
      resumeData.education = resumeData.education.map((edu, index) => ({
        ...edu,
        level: index === 0 ? "Primary" : index === 1 ? "Secondary" : "Tertiary",
      }));
    }
    if (!resumeData.styles) {
      resumeData.styles = { ...defaultStyles };
    }
    populateForm();
  }
};

// Save data
const saveData = () => {
  localStorage.setItem("resumeData", JSON.stringify(resumeData));
};

const applyTemplate = (template) => {
  const preview = document.getElementById("resume-preview");
  preview.classList.remove(
    "template-plain-preview",
    "template-simple-preview",
    "template-colorful-preview"
  );
  preview.classList.add(`template-${template}-preview`);

  // Show/hide color picker
  const colorPicker = document.getElementById("color-picker-section");
  if (template === "colorful") {
    colorPicker.classList.remove("hidden");
    applyColors();
  } else {
    colorPicker.classList.add("hidden");
  }
};

const applyColors = () => {
  document.documentElement.style.setProperty(
    "--resume-primary",
    resumeData.primaryColor
  );
  document.documentElement.style.setProperty(
    "--resume-accent",
    resumeData.accentColor
  );
};

const applyCustomStyles = () => {
  const styles = resumeData.styles;
  document.documentElement.style.setProperty(
    "--resume-name-size",
    `${styles.nameFontSize}px`
  );
  document.documentElement.style.setProperty(
    "--resume-title-size",
    `${styles.titleFontSize}px`
  );
  document.documentElement.style.setProperty(
    "--resume-section-size",
    `${styles.sectionFontSize}px`
  );
  document.documentElement.style.setProperty(
    "--resume-body-size",
    `${styles.bodyFontSize}px`
  );
  document.documentElement.style.setProperty(
    "--resume-name-color",
    styles.nameColor
  );
  document.documentElement.style.setProperty(
    "--resume-main-text-color",
    styles.mainTextColor
  );
  document.documentElement.style.setProperty(
    "--resume-sidebar-text-color",
    styles.sidebarTextColor
  );
  document.documentElement.style.setProperty(
    "--resume-padding-top",
    `${styles.paddingTop}px`
  );
  document.documentElement.style.setProperty(
    "--resume-padding-right",
    `${styles.paddingRight}px`
  );
  document.documentElement.style.setProperty(
    "--resume-padding-bottom",
    `${styles.paddingBottom}px`
  );
  document.documentElement.style.setProperty(
    "--resume-padding-left",
    `${styles.paddingLeft}px`
  );
  document.documentElement.style.setProperty(
    "--resume-margin-top",
    `${styles.marginTop}mm`
  );
  document.documentElement.style.setProperty(
    "--resume-margin-right",
    `${styles.marginRight}mm`
  );
  document.documentElement.style.setProperty(
    "--resume-margin-bottom",
    `${styles.marginBottom}mm`
  );
  document.documentElement.style.setProperty(
    "--resume-margin-left",
    `${styles.marginLeft}mm`
  );
};

const PAPER_WIDTH = 816;
const PAPER_HEIGHT = 1056;

const scalePreview = () => {
  const wrapper = document.getElementById("preview-wrapper");
  const scaler = document.getElementById("preview-scaler");
  const preview = document.getElementById("resume-preview");

  if (!wrapper || !scaler || !preview) return;

  const wrapperWidth = wrapper.clientWidth - 32;
  const wrapperHeight = wrapper.clientHeight - 32;

  const scaleX = wrapperWidth / PAPER_WIDTH;
  const scaleY = wrapperHeight / PAPER_HEIGHT;
  const scale = Math.min(scaleX, scaleY, 1);

  scaler.style.transform = `scale(${scale})`;
  scaler.style.height = `${PAPER_HEIGHT}px`;
  scaler.style.width = `${PAPER_WIDTH}px`;
};

// Populate form from saved data
const populateForm = () => {
  document.getElementById("fullName").value = resumeData.fullName;
  document.getElementById("jobTitle").value = resumeData.jobTitle;
  document.getElementById("objective").value = resumeData.objective || "";
  document.getElementById("email").value = resumeData.email;
  document.getElementById("phone").value = resumeData.phone;
  document.getElementById("location").value = resumeData.location;
  document.getElementById("website").value = resumeData.website;

  if (resumeData.photo) {
    const photoPreview = document.getElementById("photo-preview");
    photoPreview.innerHTML = `<img src="${resumeData.photo}" alt="Profile">`;
    document.getElementById("remove-photo").classList.remove("hidden");
  }

  const templateRadio = document.querySelector(
    `input[name="template"][value="${resumeData.template || "plain"}"]`
  );
  if (templateRadio) {
    templateRadio.checked = true;
  }
  applyTemplate(resumeData.template || "plain");

  document.getElementById("primary-color").value =
    resumeData.primaryColor || "#2563eb";
  document.getElementById("primary-color-text").value =
    resumeData.primaryColor || "#2563eb";
  document.getElementById("accent-color").value =
    resumeData.accentColor || "#1e40af";
  document.getElementById("accent-color-text").value =
    resumeData.accentColor || "#1e40af";
  applyColors();

  const styles = resumeData.styles || defaultStyles;
  document.getElementById("name-font-size").value = styles.nameFontSize;
  document.getElementById("title-font-size").value = styles.titleFontSize;
  document.getElementById("section-font-size").value = styles.sectionFontSize;
  document.getElementById("body-font-size").value = styles.bodyFontSize;
  document.getElementById("name-color").value = styles.nameColor;
  document.getElementById("name-color-text").value = styles.nameColor;
  document.getElementById("main-text-color").value = styles.mainTextColor;
  document.getElementById("main-text-color-text").value = styles.mainTextColor;
  document.getElementById("sidebar-text-color").value = styles.sidebarTextColor;
  document.getElementById("sidebar-text-color-text").value =
    styles.sidebarTextColor;
  document.getElementById("margin-top").value = styles.marginTop;
  document.getElementById("margin-right").value = styles.marginRight;
  document.getElementById("margin-bottom").value = styles.marginBottom;
  document.getElementById("margin-left").value = styles.marginLeft;
  document.getElementById("padding-top").value = styles.paddingTop;
  document.getElementById("padding-right").value = styles.paddingRight;
  document.getElementById("padding-bottom").value = styles.paddingBottom;
  document.getElementById("padding-left").value = styles.paddingLeft;
  applyCustomStyles();

  // Skills with percentage
  const skillsContainer = document.getElementById("skills-container");
  skillsContainer.innerHTML = "";
  resumeData.skills.forEach((skill, index) => {
    addSkillField(skill, index > 0);
  });

  // Certificates
  const certsContainer = document.getElementById("certificates-container");
  certsContainer.innerHTML = "";
  resumeData.certificates.forEach((cert, index) => {
    addCertificateField(cert, index > 0);
  });

  // Experience
  const expContainer = document.getElementById("experience-container");
  expContainer.innerHTML = "";
  resumeData.experience.forEach((exp, index) => {
    addExperienceField(exp, index > 0);
  });

  // Education
  const eduContainer = document.getElementById("education-container");
  eduContainer.innerHTML = "";
  resumeData.education.forEach((edu, index) => {
    addEducationField(edu, index > 0);
  });

  // References
  const refsContainer = document.getElementById("references-container");
  refsContainer.innerHTML = "";
  resumeData.references.forEach((ref, index) => {
    addReferenceField(ref, index > 0);
  });

  updatePreview();
  setTimeout(scalePreview, 100);
};

const updatePreview = () => {
  // Personal info
  document.getElementById("preview-name").textContent =
    resumeData.fullName || "Your Name";
  document.getElementById("preview-title").textContent =
    resumeData.jobTitle || "Position";

  // Photo
  const previewPhoto = document.getElementById("preview-photo");
  const previewPhotoPlaceholder = document.getElementById(
    "preview-photo-placeholder"
  );
  if (resumeData.photo) {
    previewPhoto.src = resumeData.photo;
    previewPhoto.classList.remove("hidden");
    previewPhotoPlaceholder.classList.add("hidden");
  } else {
    previewPhoto.classList.add("hidden");
    previewPhotoPlaceholder.classList.remove("hidden");
  }

  // Contact info
  document.getElementById("preview-phone").textContent =
    resumeData.phone || "+123-456-7890";
  document.getElementById("preview-email").textContent =
    resumeData.email || "hello@reallygreatsite.com";
  document.getElementById("preview-website").textContent =
    resumeData.website || "www.reallygreatsite.com";
  document.getElementById("preview-location").textContent =
    resumeData.location || "123 Anywhere St., Any City, ST 12345";

  // Objective
  const objectiveSection = document.getElementById("preview-objective-section");
  const objectiveContent = document.getElementById("preview-objective");
  if (resumeData.objective && resumeData.objective.trim()) {
    objectiveSection.classList.remove("hidden");
    objectiveContent.textContent = resumeData.objective;
  } else {
    objectiveSection.classList.add("hidden");
  }

  // Skills with percentage bars
  const skillsSection = document.getElementById("preview-skills-section");
  const skillsContent = document.getElementById("preview-skills");
  const validSkills = resumeData.skills.filter((s) => s.name && s.name.trim());
  if (validSkills.length > 0) {
    skillsSection.classList.remove("hidden");
    skillsContent.innerHTML = validSkills
      .map(
        (skill) => `
      <div class="skill-bar-item">
        <div class="skill-bar-header">
          <span class="skill-bar-name">${skill.name}</span>
          <span class="skill-bar-percentage">${skill.percentage}%</span>
        </div>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" style="width: ${skill.percentage}%"></div>
        </div>
      </div>
    `
      )
      .join("");
  } else {
    skillsSection.classList.add("hidden");
  }

  // Certificates
  const certsSection = document.getElementById("preview-certificates-section");
  const certsContent = document.getElementById("preview-certificates");
  const validCerts = resumeData.certificates.filter(
    (c) => c.title && c.title.trim()
  );
  if (validCerts.length > 0) {
    certsSection.classList.remove("hidden");
    certsContent.innerHTML = validCerts
      .map(
        (cert) => `
      <div class="certificate-item">
        <div class="certificate-title">${cert.title}</div>
        ${cert.year ? `<div class="certificate-year">${cert.year}</div>` : ""}
      </div>
    `
      )
      .join("");
  } else {
    certsSection.classList.add("hidden");
  }

  // Education (now in right column with level badges)
  const eduSection = document.getElementById("preview-education-section");
  const eduContent = document.getElementById("preview-education");
  const validEdu = resumeData.education.filter(
    (e) => e.school && e.school.trim()
  );
  if (validEdu.length > 0) {
    eduSection.classList.remove("hidden");
    eduContent.innerHTML = validEdu
      .map(
        (edu) => `
      <div class="resume-entry">
        <span class="education-level-badge">${edu.level || "Education"}</span>
        <div class="resume-entry-header">
          <div>
            <div class="resume-entry-title">${edu.school || "School Name"}</div>
            ${
              edu.course
                ? `<div class="resume-entry-subtitle">${edu.course}</div>`
                : ""
            }
          </div>
          <span class="resume-entry-date">${edu.start}${
          edu.start && edu.end ? " - " : ""
        }${edu.end}</span>
        </div>
      </div>
    `
      )
      .join("");
  } else {
    eduSection.classList.add("hidden");
  }

  // Experience
  const expSection = document.getElementById("preview-experience-section");
  const expContent = document.getElementById("preview-experience");
  const validExp = resumeData.experience.filter(
    (e) => e.title.trim() || e.company.trim()
  );
  if (validExp.length > 0) {
    expSection.classList.remove("hidden");
    expContent.innerHTML = validExp
      .map(
        (exp) => `
      <div class="resume-entry">
        <div class="resume-entry-header">
          <div>
            <div class="resume-entry-title">${exp.title || "Position"}</div>
            <div class="resume-entry-subtitle">${exp.company || "Company"}</div>
          </div>
          <span class="resume-entry-date">${exp.start}${
          exp.start && exp.end ? " - " : ""
        }${exp.end}</span>
        </div>
        ${
          exp.description
            ? `<p class="resume-entry-description">${exp.description}</p>`
            : ""
        }
      </div>
    `
      )
      .join("");
  } else {
    expSection.classList.add("hidden");
  }

  const refSection = document.getElementById("preview-references-main-section");
  const refContent = document.getElementById("preview-references-main");
  const validRef = resumeData.references.filter((r) => r.name.trim());
  if (validRef.length > 0) {
    refSection.classList.remove("hidden");
    refContent.innerHTML = validRef
      .map(
        (ref) => `
      <div class="reference-item">
        <div class="reference-name">${ref.name}</div>
        <div class="reference-title">${ref.company}</div>
        <div class="reference-contact">
          ${
            ref.phone ? `<span><strong>Phone:</strong> ${ref.phone}</span>` : ""
          }
          ${
            ref.email ? `<span><strong>Email:</strong> ${ref.email}</span>` : ""
          }
        </div>
      </div>
    `
      )
      .join("");
  } else {
    refSection.classList.add("hidden");
  }

  saveData();
};

const addSkillField = (
  data = { name: "", percentage: 70 },
  showRemove = true
) => {
  const container = document.getElementById("skills-container");
  const div = document.createElement("div");
  div.className = "skill-field-row";
  div.innerHTML = `
    <div class="skill-field-header">
      <input type="text" placeholder="e.g., UI/UX Design" value="${
        data.name || ""
      }" class="input flex-1 skill-name">
      <button class="btn-remove remove-skill ${showRemove ? "" : "hidden"}">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </button>
    </div>
    <div class="skill-range-row">
      <input type="range" min="0" max="100" value="${
        data.percentage || 70
      }" class="skill-range">
      <span class="skill-percentage">${data.percentage || 70}%</span>
    </div>
  `;
  container.appendChild(div);

  const nameInput = div.querySelector(".skill-name");
  const rangeInput = div.querySelector(".skill-range");
  const percentageSpan = div.querySelector(".skill-percentage");

  nameInput.addEventListener("input", () => {
    const index = Array.from(container.children).indexOf(div);
    resumeData.skills[index].name = nameInput.value;
    updatePreview();
  });

  rangeInput.addEventListener("input", () => {
    const index = Array.from(container.children).indexOf(div);
    const value = Number.parseInt(rangeInput.value);
    resumeData.skills[index].percentage = value;
    percentageSpan.textContent = `${value}%`;
    updatePreview();
  });

  div.querySelector(".remove-skill").addEventListener("click", () => {
    const index = Array.from(container.children).indexOf(div);
    resumeData.skills.splice(index, 1);
    div.remove();
    updatePreview();
    updateRemoveButtons();
  });

  updateRemoveButtons();
};

const addCertificateField = (
  data = { title: "", year: "" },
  showRemove = true
) => {
  const container = document.getElementById("certificates-container");
  const div = document.createElement("div");
  div.className = "field-item certificate-field-item";
  div.innerHTML = `
    <div class="field-header">
      <input type="text" placeholder="Certificate / Seminar Title" value="${
        data.title || ""
      }" class="input flex-1 cert-title">
      <button class="btn-remove remove-certificate ${
        showRemove ? "" : "hidden"
      }">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </button>
    </div>
    <input type="text" placeholder="Year (e.g., 2023)" value="${
      data.year || ""
    }" class="input cert-year">
  `;
  container.appendChild(div);

  const inputs = div.querySelectorAll("input");
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const index = Array.from(container.children).indexOf(div);
      resumeData.certificates[index] = {
        title: div.querySelector(".cert-title").value,
        year: div.querySelector(".cert-year").value,
      };
      updatePreview();
    });
  });

  div.querySelector(".remove-certificate").addEventListener("click", () => {
    const index = Array.from(container.children).indexOf(div);
    resumeData.certificates.splice(index, 1);
    div.remove();
    updatePreview();
    updateRemoveButtons();
  });

  updateRemoveButtons();
};

const addExperienceField = (
  data = { title: "", company: "", start: "", end: "", description: "" },
  showRemove = true
) => {
  const container = document.getElementById("experience-container");
  const div = document.createElement("div");
  div.className = "field-item experience-item";
  div.innerHTML = `
    <div class="field-header">
      <input type="text" placeholder="Job Title" value="${
        data.title
      }" class="input flex-1 exp-title">
      <button class="btn-remove remove-experience ${
        showRemove ? "" : "hidden"
      }">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </button>
    </div>
    <input type="text" placeholder="Company Name | Location" value="${
      data.company
    }" class="input exp-company">
    <div class="field-grid">
      <input type="text" placeholder="Start Date (e.g., 2019)" value="${
        data.start
      }" class="input exp-start">
      <input type="text" placeholder="End Date (e.g., 2022)" value="${
        data.end
      }" class="input exp-end">
    </div>
    <textarea placeholder="Describe your responsibilities and achievements..." class="input textarea exp-description" rows="3">${
      data.description
    }</textarea>
  `;
  container.appendChild(div);

  const inputs = div.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const index = Array.from(container.children).indexOf(div);
      resumeData.experience[index] = {
        title: div.querySelector(".exp-title").value,
        company: div.querySelector(".exp-company").value,
        start: div.querySelector(".exp-start").value,
        end: div.querySelector(".exp-end").value,
        description: div.querySelector(".exp-description").value,
      };
      updatePreview();
    });
  });

  div.querySelector(".remove-experience").addEventListener("click", () => {
    const index = Array.from(container.children).indexOf(div);
    resumeData.experience.splice(index, 1);
    div.remove();
    updatePreview();
    updateRemoveButtons();
  });

  updateRemoveButtons();
};

const addEducationField = (
  data = { level: "Primary", school: "", course: "", start: "", end: "" },
  showRemove = true
) => {
  const container = document.getElementById("education-container");
  const div = document.createElement("div");
  div.className = "field-item education-item";
  div.innerHTML = `
    <div class="field-header">
      <select class="input edu-level" style="width: auto; min-width: 120px;">
        <option value="Primary" ${
          data.level === "Primary" ? "selected" : ""
        }>Primary</option>
        <option value="Secondary" ${
          data.level === "Secondary" ? "selected" : ""
        }>Secondary</option>
        <option value="Tertiary" ${
          data.level === "Tertiary" ? "selected" : ""
        }>Tertiary</option>
      </select>
      <button class="btn-remove remove-education ${showRemove ? "" : "hidden"}">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </button>
    </div>
    <input type="text" placeholder="School / University Name" value="${
      data.school || ""
    }" class="input edu-school">
    <input type="text" placeholder="Course / Degree (optional)" value="${
      data.course || ""
    }" class="input edu-course">
    <div class="field-grid">
      <input type="text" placeholder="Start Year" value="${
        data.start || ""
      }" class="input edu-start">
      <input type="text" placeholder="End Year" value="${
        data.end || ""
      }" class="input edu-end">
    </div>
  `;
  container.appendChild(div);

  const inputs = div.querySelectorAll("input, select");
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const index = Array.from(container.children).indexOf(div);
      resumeData.education[index] = {
        level: div.querySelector(".edu-level").value,
        school: div.querySelector(".edu-school").value,
        course: div.querySelector(".edu-course").value,
        start: div.querySelector(".edu-start").value,
        end: div.querySelector(".edu-end").value,
      };
      updatePreview();
    });
    input.addEventListener("change", () => {
      const index = Array.from(container.children).indexOf(div);
      resumeData.education[index] = {
        level: div.querySelector(".edu-level").value,
        school: div.querySelector(".edu-school").value,
        course: div.querySelector(".edu-course").value,
        start: div.querySelector(".edu-start").value,
        end: div.querySelector(".edu-end").value,
      };
      updatePreview();
    });
  });

  div.querySelector(".remove-education").addEventListener("click", () => {
    const index = Array.from(container.children).indexOf(div);
    resumeData.education.splice(index, 1);
    div.remove();
    updatePreview();
    updateRemoveButtons();
  });

  updateRemoveButtons();
};

const addReferenceField = (
  data = { name: "", company: "", phone: "", email: "" },
  showRemove = true
) => {
  const container = document.getElementById("references-container");
  const div = document.createElement("div");
  div.className = "field-item reference-item";
  div.innerHTML = `
    <div class="field-header">
      <input type="text" placeholder="Reference Name" value="${
        data.name || ""
      }" class="input flex-1 ref-name">
      <button class="btn-remove remove-reference ${showRemove ? "" : "hidden"}">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </button>
    </div>
    <input type="text" placeholder="Company / Title (e.g., ABC Corp / Manager)" value="${
      data.company || ""
    }" class="input ref-company">
    <div class="field-grid">
      <input type="text" placeholder="Phone" value="${
        data.phone || ""
      }" class="input ref-phone">
      <input type="email" placeholder="Email" value="${
        data.email || ""
      }" class="input ref-email">
    </div>
  `;
  container.appendChild(div);

  const inputs = div.querySelectorAll("input");
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const index = Array.from(container.children).indexOf(div);
      resumeData.references[index] = {
        name: div.querySelector(".ref-name").value,
        company: div.querySelector(".ref-company").value,
        phone: div.querySelector(".ref-phone").value,
        email: div.querySelector(".ref-email").value,
      };
      updatePreview();
    });
  });

  div.querySelector(".remove-reference").addEventListener("click", () => {
    const index = Array.from(container.children).indexOf(div);
    resumeData.references.splice(index, 1);
    div.remove();
    updatePreview();
    updateRemoveButtons();
  });

  updateRemoveButtons();
};

// Update remove button visibility
const updateRemoveButtons = () => {
  const containers = [
    { el: document.getElementById("skills-container"), btn: ".remove-skill" },
    {
      el: document.getElementById("certificates-container"),
      btn: ".remove-certificate",
    },
    {
      el: document.getElementById("experience-container"),
      btn: ".remove-experience",
    },
    {
      el: document.getElementById("education-container"),
      btn: ".remove-education",
    },
    {
      el: document.getElementById("references-container"),
      btn: ".remove-reference",
    }, // Added references container
  ];

  containers.forEach(({ el, btn }) => {
    const items = el.children;
    Array.from(items).forEach((item, index) => {
      const removeBtn = item.querySelector(btn);
      if (removeBtn) {
        if (items.length === 1) {
          removeBtn.classList.add("hidden");
        } else {
          removeBtn.classList.remove("hidden");
        }
      }
    });
  });
};

// Event listeners for adding fields
document.getElementById("add-skill").addEventListener("click", () => {
  resumeData.skills.push({ name: "", percentage: 70 });
  addSkillField({ name: "", percentage: 70 }, true);
});

document.getElementById("add-certificate").addEventListener("click", () => {
  resumeData.certificates.push({ title: "", year: "" });
  addCertificateField({ title: "", year: "" }, true);
});

document.getElementById("add-experience").addEventListener("click", () => {
  resumeData.experience.push({
    title: "",
    company: "",
    start: "",
    end: "",
    description: "",
  });
  addExperienceField(
    { title: "", company: "", start: "", end: "", description: "" },
    true
  );
});

document.getElementById("add-education").addEventListener("click", () => {
  resumeData.education.push({
    level: "Primary",
    school: "",
    course: "",
    start: "",
    end: "",
  });
  addEducationField(
    { level: "Primary", school: "", course: "", start: "", end: "" },
    true
  );
});

document.getElementById("add-reference").addEventListener("click", () => {
  resumeData.references.push({ name: "", company: "", phone: "", email: "" });
  addReferenceField({ name: "", company: "", phone: "", email: "" }, true);
});

// Personal info event listeners
["fullName", "jobTitle", "email", "phone", "location", "website"].forEach(
  (id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      resumeData[id] = e.target.value;
      updatePreview();
    });
  }
);

// Objective field listener
document.getElementById("objective").addEventListener("input", (e) => {
  resumeData.objective = e.target.value;
  updatePreview();
});

document.querySelectorAll('input[name="template"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    resumeData.template = e.target.value;
    applyTemplate(e.target.value);
    if (e.target.value === "colorful") {
      applyColors();
    }
    updatePreview();
    saveData();
  });
});

document.getElementById("primary-color").addEventListener("input", (e) => {
  resumeData.primaryColor = e.target.value;
  document.getElementById("primary-color-text").value = e.target.value;
  applyColors();
  saveData();
});

document.getElementById("primary-color-text").addEventListener("input", (e) => {
  const color = e.target.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
    resumeData.primaryColor = color;
    document.getElementById("primary-color").value = color;
    applyColors();
    saveData();
  }
});

document.getElementById("accent-color").addEventListener("input", (e) => {
  resumeData.accentColor = e.target.value;
  document.getElementById("accent-color-text").value = e.target.value;
  applyColors();
  saveData();
});

document.getElementById("accent-color-text").addEventListener("input", (e) => {
  const color = e.target.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
    resumeData.accentColor = color;
    document.getElementById("accent-color").value = color;
    applyColors();
    saveData();
  }
});

// Font sizes
[
  "name-font-size",
  "title-font-size",
  "section-font-size",
  "body-font-size",
].forEach((id) => {
  document.getElementById(id).addEventListener("input", (e) => {
    const keyMap = {
      "name-font-size": "nameFontSize",
      "title-font-size": "titleFontSize",
      "section-font-size": "sectionFontSize",
      "body-font-size": "bodyFontSize",
    };
    resumeData.styles[keyMap[id]] =
      Number.parseInt(e.target.value) || defaultStyles[keyMap[id]];
    applyCustomStyles();
    saveData();
  });
});

// Text colors with color picker and text input sync
const colorInputs = [
  { picker: "name-color", text: "name-color-text", key: "nameColor" },
  {
    picker: "main-text-color",
    text: "main-text-color-text",
    key: "mainTextColor",
  },
  {
    picker: "sidebar-text-color",
    text: "sidebar-text-color-text",
    key: "sidebarTextColor",
  },
];

colorInputs.forEach(({ picker, text, key }) => {
  document.getElementById(picker).addEventListener("input", (e) => {
    resumeData.styles[key] = e.target.value;
    document.getElementById(text).value = e.target.value;
    applyCustomStyles();
    saveData();
  });

  document.getElementById(text).addEventListener("input", (e) => {
    const color = e.target.value;
    if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
      resumeData.styles[key] = color;
      document.getElementById(picker).value = color;
      applyCustomStyles();
      saveData();
    }
  });
});

// Margins
["margin-top", "margin-right", "margin-bottom", "margin-left"].forEach((id) => {
  document.getElementById(id).addEventListener("input", (e) => {
    const keyMap = {
      "margin-top": "marginTop",
      "margin-right": "marginRight",
      "margin-bottom": "marginBottom",
      "margin-left": "marginLeft",
    };
    resumeData.styles[keyMap[id]] = Number.parseInt(e.target.value) || 0;
    applyCustomStyles();
    saveData();
  });
});

// Padding
["padding-top", "padding-right", "padding-bottom", "padding-left"].forEach(
  (id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      const keyMap = {
        "padding-top": "paddingTop",
        "padding-right": "paddingRight",
        "padding-bottom": "paddingBottom",
        "padding-left": "paddingLeft",
      };
      resumeData.styles[keyMap[id]] = Number.parseInt(e.target.value) || 0;
      applyCustomStyles();
      saveData();
    });
  }
);

document.getElementById("reset-styles").addEventListener("click", () => {
  if (confirm("Reset all style customizations to default?")) {
    resumeData.styles = { ...defaultStyles };
    populateForm();
  }
});

document.getElementById("photo-input").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      resumeData.photo = event.target.result;
      const photoPreview = document.getElementById("photo-preview");
      photoPreview.innerHTML = `<img src="${event.target.result}" alt="Profile">`;
      document.getElementById("remove-photo").classList.remove("hidden");
      updatePreview();
    };
    reader.readAsDataURL(file);
  }
});

document.getElementById("remove-photo").addEventListener("click", () => {
  resumeData.photo = "";
  const photoPreview = document.getElementById("photo-preview");
  photoPreview.innerHTML = `
    <svg class="photo-placeholder-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
    </svg>
  `;
  document.getElementById("remove-photo").classList.add("hidden");
  document.getElementById("photo-input").value = "";
  updatePreview();
});

// Reset form
document.getElementById("reset-btn").addEventListener("click", () => {
  if (confirm("Are you sure you want to reset all data?")) {
    localStorage.removeItem("resumeData");
    resumeData = {
      fullName: "",
      jobTitle: "",
      objective: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      skills: [{ name: "", percentage: 70 }],
      certificates: [{ title: "", year: "" }],
      experience: [
        { title: "", company: "", start: "", end: "", description: "" },
      ],
      education: [
        { level: "Primary", school: "", course: "", start: "", end: "" },
      ],
      references: [{ name: "", company: "", phone: "", email: "" }],
      photo: "",
      template: "plain",
      primaryColor: "#2563eb",
      accentColor: "#1e40af",
      styles: { ...defaultStyles },
    };
    populateForm();
  }
});

const downloadPDF = async () => {
  const preview = document.getElementById("resume-preview");
  const scaler = document.getElementById("preview-scaler");
  const downloadBtn = document.getElementById("download-btn");

  // Show loading state
  const originalText = downloadBtn.innerHTML;
  downloadBtn.innerHTML = "Generating PDF...";
  downloadBtn.disabled = true;

  try {
    // Store original transform
    const originalTransform = scaler.style.transform;

    // Temporarily remove transform for capture
    scaler.style.transform = "none";

    // Wait for layout to settle
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Dynamically load html2canvas and jsPDF
    if (!window.html2canvas) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }

    if (!window.jspdf) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }

    // Capture the preview as canvas at actual size
    const canvas = await html2canvas(preview, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
      width: PAPER_WIDTH,
      height: PAPER_HEIGHT,
    });

    // Restore transform
    scaler.style.transform = originalTransform;

    // Convert to PDF
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;

    // Letter size in mm: 215.9 x 279.4
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "letter",
    });

    const pageWidth = 215.9;
    const pageHeight = 279.4;

    // Calculate dimensions to fit the page with margins
    const margins = resumeData.styles;
    const availableWidth = pageWidth - margins.marginLeft - margins.marginRight;
    const availableHeight =
      pageHeight - margins.marginTop - margins.marginBottom;

    const imgWidth = availableWidth;
    const imgHeight = (canvas.height * availableWidth) / canvas.width;

    // Add image to PDF
    pdf.addImage(
      imgData,
      "PNG",
      margins.marginLeft,
      margins.marginTop,
      imgWidth,
      Math.min(imgHeight, availableHeight)
    );

    // Save the PDF
    pdf.save(`${resumeData.fullName || "Resume"}.pdf`);
  } catch (error) {
    console.error("Error generating PDF:", error);
    alert("Error generating PDF. Please try again.");

    // Restore transform on error
    scaler.style.transform = originalTransform;
  } finally {
    // Restore button state
    downloadBtn.innerHTML = originalText;
    downloadBtn.disabled = false;
  }
};
document.getElementById("download-btn").addEventListener("click", downloadPDF);

document.getElementById("maximize-btn").addEventListener("click", () => {
  const modal = document.getElementById("fullscreen-modal");
  const fullscreenContent = document.getElementById("fullscreen-content");
  const preview = document.getElementById("resume-preview");

  const clone = preview.cloneNode(true);
  clone.id = "resume-preview-clone";

  fullscreenContent.innerHTML = "";

  const scalerWrapper = document.createElement("div");
  scalerWrapper.className = "preview-scaler";
  scalerWrapper.style.width = `${PAPER_WIDTH}px`;
  scalerWrapper.style.height = `${PAPER_HEIGHT}px`;
  scalerWrapper.appendChild(clone);

  fullscreenContent.appendChild(scalerWrapper);

  modal.classList.remove("hidden");

  setTimeout(() => {
    const contentWidth = fullscreenContent.clientWidth - 64;
    const contentHeight = fullscreenContent.clientHeight - 64;

    const scaleX = contentWidth / PAPER_WIDTH;
    const scaleY = contentHeight / PAPER_HEIGHT;
    const scale = Math.min(scaleX, scaleY, 1);

    scalerWrapper.style.transform = `scale(${scale})`;
    scalerWrapper.style.transformOrigin = "center center";
  }, 10);
});

document.getElementById("close-fullscreen").addEventListener("click", () => {
  document.getElementById("fullscreen-modal").classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("fullscreen-modal").classList.add("hidden");
  }
});

window.addEventListener("resize", scalePreview);

// Initialize
loadSavedData();
if (!localStorage.getItem("resumeData")) {
  populateForm();
}

setTimeout(scalePreview, 100);
