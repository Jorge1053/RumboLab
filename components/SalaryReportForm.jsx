// components/SalaryReportForm.jsx
"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

const INITIAL_FORM = {
  monthly_salary: "",
  currency_code: "ARS",
  years_experience: "",
  work_modality: "presencial",
  contract_type: "relación de dependencia",
  stress_level: "3",
  happiness_level: "3",
  story: "",
};

export default function SalaryReportForm({
  careerSlug,
  careerName,
  countrySlug,
  countryName,
  citySlug,
  cityName,
  level,
  onSubmitted,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [okMessage, setOkMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setOkMessage("");

    const salary = Number(form.monthly_salary);
    const years = Number(form.years_experience || 0);

    if (!salary || salary <= 0) {
      setErrorMessage("Por favor ingresa un sueldo mensual válido.");
      return;
    }

    if (form.story.length > 600) {
      setErrorMessage("La historia no puede superar los 600 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from("salary_reports").insert({
        career_slug: careerSlug,
        country_slug: countrySlug,
        country_name: countryName,
        city_slug: citySlug,
        city_name: cityName,
        level,
        monthly_salary: salary,
        currency_code: form.currency_code,
        years_experience: years,
        work_modality: form.work_modality,
        contract_type: form.contract_type,
        stress_level: Number(form.stress_level),
        happiness_level: Number(form.happiness_level),
        story: form.story.trim() || null,
      });

      if (error) {
        console.error(error);
        setErrorMessage("Ocurrió un error al guardar tu dato. Intenta de nuevo.");
      } else {
        setOkMessage("¡Gracias! Tu dato ya está ayudando a otros.");
        setForm(INITIAL_FORM);
        if (onSubmitted) onSubmitted();
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Ocurrió un error inesperado. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 mt-6 shadow-sm">
      <h3 className="text-sm font-semibold mb-1 text-slate-900">
        Comparte tu realidad salarial
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Anónimo, rápido y sin datos personales. Ayudas a que otros no acepten sueldos injustos.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Sueldo mensual aproximado
            </label>
            <input
              type="number"
              name="monthly_salary"
              value={form.monthly_salary}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
              placeholder="Ej. 800000"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Moneda
            </label>
            <select
              name="currency_code"
              value={form.currency_code}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
            >
              <option value="ARS">ARS</option>
              <option value="COP">COP</option>
              <option value="CLP">CLP</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Años de experiencia total
            </label>
            <input
              type="number"
              step="0.5"
              min="0"
              name="years_experience"
              value={form.years_experience}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
              placeholder="Ej. 1.5"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Modalidad de trabajo
            </label>
            <select
              name="work_modality"
              value={form.work_modality}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
            >
              <option value="presencial">Presencial</option>
              <option value="remoto">Remoto</option>
              <option value="híbrido">Híbrido</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Tipo de contrato
            </label>
            <select
              name="contract_type"
              value={form.contract_type}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
            >
              <option value="relación de dependencia">
                Relación de dependencia
              </option>
              <option value="freelance">Freelance</option>
              <option value="monotributo">Monotributo / independiente</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                Estrés (1–5)
              </label>
              <input
                type="number"
                min="1"
                max="5"
                name="stress_level"
                value={form.stress_level}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                Satisfacción (1–5)
              </label>
              <input
                type="number"
                min="1"
                max="5"
                name="happiness_level"
                value={form.happiness_level}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs text-slate-500 mb-1">
            Cuenta en pocas líneas cómo es tu realidad (opcional)
          </label>
          <textarea
            name="story"
            value={form.story}
            onChange={handleChange}
            maxLength={600}
            rows={3}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 resize-none"
            placeholder="Ej: Trabajo como jr en una software factory, 2 años de experiencia, remoto parcial..."
          />
          <p className="mt-1 text-[11px] text-slate-500">
            Máx. 600 caracteres.
          </p>
        </div>

        {errorMessage && (
          <p className="text-xs text-red-500">{errorMessage}</p>
        )}
        {okMessage && (
          <p className="text-xs text-emerald-600">{okMessage}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 text-sm font-medium text-white disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {loading ? "Enviando..." : "Enviar mi dato anónimo"}
        </button>
      </form>
    </div>
  );
}
