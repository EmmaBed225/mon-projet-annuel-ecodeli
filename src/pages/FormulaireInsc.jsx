// src/pages/ClientFormulaire.jsx
import React from "react";
import { useForm } from "react-hook-form";
import "../styles/client.css";

export default function FormulaireInsc() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({ mode: "onChange" });

  const onSubmit = (data) => {
    console.log("Nouveau client :", data);
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        <h1 className="signup-title">Sign Up</h1>

        <form className="signup-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* First name */}
          <label htmlFor="firstName" className="field-label">
            First name <span className="required">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            className={`field-input ${errors.firstName ? "field-error" : ""}`}
            placeholder="First name"
            {...register("firstName", { required: "First name is required" })}
          />
          {errors.firstName && (
            <p className="error-text">{errors.firstName.message}</p>
          )}

          {/* Last name */}
          <label htmlFor="lastName" className="field-label">
            Last name
          </label>
          <input
            id="lastName"
            type="text"
            className={`field-input ${errors.lastName ? "field-error" : ""}`}
            placeholder="Last name"
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="error-text">{errors.lastName.message}</p>
          )}

          {/* Email */}
          <label htmlFor="email" className="field-label">
            Email address <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            className={`field-input ${errors.email ? "field-error" : ""}`}
            placeholder="Email address"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Email format invalid",
              },
            })}
          />
          {errors.email && <p className="error-text">{errors.email.message}</p>}

          {/* Password */}
          <label htmlFor="password" className="field-label">
            Password <span className="required">*</span>
          </label>
          <input
            id="password"
            type="password"
            className={`field-input ${errors.password ? "field-error" : ""}`}
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "6 characters minimum" },
            })}
          />
          {errors.password && (
            <p className="error-text">{errors.password.message}</p>
          )}

          {/* Role */}
          <label htmlFor="role" className="field-label">
            Role <span className="required">*</span>
          </label>
          <select
            id="role"
            className={`field-input ${errors.role ? "field-error" : ""}`}
            {...register("role", { required: "Role is required" })}
            defaultValue=""
          >
            <option value="" disabled>
              Rôle
            </option>
            <option value="client">Client</option>
            <option value="coursier">Coursier</option>
            <option value="commercant">Commerçant</option>
            <option value="personnel">Personnel</option>
          </select>
          {errors.role && <p className="error-text">{errors.role.message}</p>}

          {/* Button de finalisation */}
          <button
            type="submit"
            className={`submit-btn ${!isValid || isSubmitting ? "disabled" : ""}`}
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? "..." : "CREATE ACCOUNT"}
          </button>
        </form>
      </div>
    </div>
  );
}
