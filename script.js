
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const profileForm = document.getElementById("profileForm");
    const profileMessage = document.getElementById("profileMessage");

    const previewName = document.getElementById("previewName");
    const previewLocation = document.getElementById("previewLocation");
    const previewEducation = document.getElementById("previewEducation");
    const previewExperience = document.getElementById("previewExperience");
    const previewSkills = document.getElementById("previewSkills");

    const generateCV = document.getElementById("generateCV");
    const cvPreview = document.getElementById("cvPreview");
    const cvMessage = document.getElementById("cvMessage");

    const opportunitySearch = document.getElementById("opportunitySearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const opportunityList = document.getElementById("opportunityList");

    let savedProfile = null;

    // 1. Profile form
    if (profileForm) {
        profileForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const location = document.getElementById("location").value.trim();
            const education = document.getElementById("education").value.trim();
            const experience = document.getElementById("experience").value.trim();
            const skills = document.getElementById("skills").value.trim();
            const portfolio = document.getElementById("portfolio").value.trim();

            if (!fullName || !location || !skills) {
                profileMessage.textContent =
                    "Please enter your name, location and skills.";
                return;
            }

            savedProfile = {
                fullName,
                location,
                education,
                experience,
                skills,
                portfolio
            };

            // Update the passport
            previewName.textContent = fullName;
            previewLocation.textContent = location;
            previewEducation.textContent = education || "Not provided";
            previewExperience.textContent = experience || "Not provided";

            // Display skills
            previewSkills.replaceChildren();

            const skillList = skills.split(",")
                .map(function (skill) {
                    return skill.trim();
                })
                .filter(function (skill) {
                    return skill.length > 0;
                });

            skillList.forEach(function (skill) {
                const skillTag = document.createElement("span");
                skillTag.textContent = skill;
                previewSkills.appendChild(skillTag);
            });

            profileMessage.textContent =
                "Your Skills Passport has been updated successfully!";

            cvMessage.textContent = "";
        });
    }

    // 2. CV draft generator
    if (generateCV && cvPreview) {
        generateCV.addEventListener("click", function () {

            if (!savedProfile) {
                cvMessage.textContent =
                    "Please create your Skills Passport first.";
                return;
            }

            cvPreview.replaceChildren();

            function addHeading(text, tagName) {
                const heading = document.createElement(tagName);
                heading.textContent = text;
                cvPreview.appendChild(heading);
            }

            function addParagraph(text) {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;
                cvPreview.appendChild(paragraph);
            }

            addHeading(savedProfile.fullName, "h3");
            addParagraph(savedProfile.location);

            addHeading("Professional Profile", "h4");
            addParagraph(
                "Motivated individual with skills in " +
                savedProfile.skills + "."
            );

            addHeading("Education", "h4");
            addParagraph(savedProfile.education || "Not provided");

            addHeading("Experience", "h4");
            addParagraph(savedProfile.experience || "Not provided");

            addHeading("Skills", "h4");
            addParagraph(savedProfile.skills);

            if (savedProfile.portfolio) {
                addHeading("Portfolio", "h4");
                addParagraph(savedProfile.portfolio);
            }

            cvMessage.textContent =
                "Your CV draft is ready. Please review it.";
        });
    }

    // 3. Opportunity search and filter
    if (opportunityList) {

        const opportunityCards =
            opportunityList.querySelectorAll(".opportunity-card");

        const noResults = document.createElement("p");
        noResults.textContent =
            "No matching opportunities found. Try another search.";
        noResults.style.display = "none";
        noResults.style.textAlign = "center";
        noResults.style.padding = "20px";
        noResults.style.color = "#718096";

        opportunityList.appendChild(noResults);

        function filterOpportunities() {

            const searchText = opportunitySearch
                ? opportunitySearch.value.toLowerCase().trim()
                : "";

            const selectedCategory = categoryFilter
                ? categoryFilter.value.toLowerCase()
                : "all";

            let visibleCount = 0;

            opportunityCards.forEach(function (card) {

                const cardText = card.textContent.toLowerCase();

                const cardCategory =
                    (card.dataset.category || "").toLowerCase();

                const matchesSearch = cardText.includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory;

                if (matchesSearch && matchesCategory) {
                    card.style.display = "";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }

        if (opportunitySearch) {
            opportunitySearch.addEventListener(
                "input",
                filterOpportunities
            );
        }

        if (categoryFilter) {
            categoryFilter.addEventListener(
                "change",
                filterOpportunities
            );
        }
    }

    console.log("SkillBridge AI is running successfully!");

});
