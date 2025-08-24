import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileForm = () => {
  const [formData, setFormData] = useState<any>({});
  const [skillInput, setSkillInput] = useState("");
  const navigate = useNavigate();

  // ✅ Submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("portfolioData", JSON.stringify(formData));
    navigate("/portfolio/1");
  };

  // ✅ Add skill
  const addSkill = () => {
    if (!skillInput) return;
    setFormData({
      ...formData,
      skills: [...(formData.skills || []), skillInput],
    });
    setSkillInput("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "2rem" }}>
      {/* ------------------ HERO ------------------ */}
      <h2>Hero Section</h2>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) =>
          setFormData({ ...formData, hero: { ...formData.hero, name: e.target.value } })
        }
      />
      <input
        type="text"
        placeholder="Title"
        onChange={(e) =>
          setFormData({ ...formData, hero: { ...formData.hero, title: e.target.value } })
        }
      />
      <input
        type="text"
        placeholder="Tagline"
        onChange={(e) =>
          setFormData({ ...formData, hero: { ...formData.hero, tagline: e.target.value } })
        }
      />
      <input
        type="text"
        placeholder="Profile Image URL"
        onChange={(e) =>
          setFormData({
            ...formData,
            hero: { ...formData.hero, profileImage: e.target.value },
          })
        }
      />

      {/* ------------------ ABOUT ------------------ */}
      <h2>About Me</h2>
      <textarea
        placeholder="Bio"
        onChange={(e) =>
          setFormData({ ...formData, about: { ...formData.about, bio: e.target.value } })
        }
      />
      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setFormData({ ...formData, about: { ...formData.about, email: e.target.value } })
        }
      />
      <input
        type="text"
        placeholder="Phone"
        onChange={(e) =>
          setFormData({ ...formData, about: { ...formData.about, phone: e.target.value } })
        }
      />
      <input
        type="text"
        placeholder="Location"
        onChange={(e) =>
          setFormData({ ...formData, about: { ...formData.about, location: e.target.value } })
        }
      />

      {/* ------------------ SKILLS ------------------ */}
      <h2>Skills</h2>
      <input
        type="text"
        placeholder="Enter a skill"
        value={skillInput}
        onChange={(e) => setSkillInput(e.target.value)}
      />
      <button type="button" onClick={addSkill}>
        Add Skill
      </button>
      <ul>
        {(formData.skills || []).map((s: string, i: number) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      {/* ------------------ SERVICES ------------------ */}
      <h2>Services</h2>
      <input
        type="text"
        placeholder="Service Title"
        onChange={(e) =>
          setFormData({
            ...formData,
            services: [
              ...(formData.services || []),
              { title: e.target.value, description: "" },
            ],
          })
        }
      />
      <input
        type="text"
        placeholder="Service Description"
        onChange={(e) => {
          const last = formData.services?.[formData.services.length - 1];
          if (!last) return;
          const updated = [...formData.services];
          updated[updated.length - 1].description = e.target.value;
          setFormData({ ...formData, services: updated });
        }}
      />

      {/* ------------------ PORTFOLIO ------------------ */}
      <h2>Portfolio Projects</h2>
      <input
        type="text"
        placeholder="Project Title"
        onChange={(e) =>
          setFormData({
            ...formData,
            portfolio: [
              ...(formData.portfolio || []),
              { title: e.target.value, image: "", description: "" },
            ],
          })
        }
      />
      <input
        type="text"
        placeholder="Project Image URL"
        onChange={(e) => {
          const last = formData.portfolio?.[formData.portfolio.length - 1];
          if (!last) return;
          const updated = [...formData.portfolio];
          updated[updated.length - 1].image = e.target.value;
          setFormData({ ...formData, portfolio: updated });
        }}
      />
      <input
        type="text"
        placeholder="Project Description"
        onChange={(e) => {
          const last = formData.portfolio?.[formData.portfolio.length - 1];
          if (!last) return;
          const updated = [...formData.portfolio];
          updated[updated.length - 1].description = e.target.value;
          setFormData({ ...formData, portfolio: updated });
        }}
      />

      {/* ------------------ TESTIMONIALS ------------------ */}
      <h2>Testimonials</h2>
      <input
        type="text"
        placeholder="Client Quote"
        onChange={(e) =>
          setFormData({
            ...formData,
            testimonials: [
              ...(formData.testimonials || []),
              { quote: e.target.value, client: "" },
            ],
          })
        }
      />
      <input
        type="text"
        placeholder="Client Name"
        onChange={(e) => {
          const last = formData.testimonials?.[formData.testimonials.length - 1];
          if (!last) return;
          const updated = [...formData.testimonials];
          updated[updated.length - 1].client = e.target.value;
          setFormData({ ...formData, testimonials: updated });
        }}
      />

      {/* ------------------ BLOG ------------------ */}
      <h2>Blog</h2>
      <input
        type="text"
        placeholder="Blog Title"
        onChange={(e) =>
          setFormData({
            ...formData,
            blog: [
              ...(formData.blog || []),
              { title: e.target.value, summary: "" },
            ],
          })
        }
      />
      <textarea
        placeholder="Blog Summary"
        onChange={(e) => {
          const last = formData.blog?.[formData.blog.length - 1];
          if (!last) return;
          const updated = [...formData.blog];
          updated[updated.length - 1].summary = e.target.value;
          setFormData({ ...formData, blog: updated });
        }}
      />

      {/* ------------------ CONTACT ------------------ */}
      <h2>Contact</h2>
      <textarea
        placeholder="Message"
        onChange={(e) =>
          setFormData({ ...formData, contact: { ...formData.contact, message: e.target.value } })
        }
      />
      <input
        type="email"
        placeholder="Contact Email"
        onChange={(e) =>
          setFormData({ ...formData, contact: { ...formData.contact, email: e.target.value } })
        }
      />
      <input
        type="text"
        placeholder="Contact Phone"
        onChange={(e) =>
          setFormData({ ...formData, contact: { ...formData.contact, phone: e.target.value } })
        }
      />

      {/* ------------------ SUBMIT ------------------ */}
      <button type="submit" style={{ marginTop: "1rem" }}>
        Generate Portfolio
      </button>
    </form>
  );
};

export default ProfileForm;
