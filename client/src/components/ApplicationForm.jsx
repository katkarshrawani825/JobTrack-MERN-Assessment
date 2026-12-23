import { useState } from 'react';
import { createApplication } from '../api';

function ApplicationForm({ onAdd }) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'applied',
    jobLink: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const validate = () => {
    const nextErrors = {};
    const company = formData.company.trim();
    const role = formData.role.trim();
    const jobLink = formData.jobLink.trim();

    if (!company) {
      nextErrors.company = 'Company is required.';
    } else if (company.length > 100) {
      nextErrors.company = 'Company must be 100 characters or fewer.';
    }

    if (!role) {
      nextErrors.role = 'Role is required.';
    } else if (role.length > 100) {
      nextErrors.role = 'Role must be 100 characters or fewer.';
    }

    if (!['applied', 'interview', 'rejected', 'offer'].includes(formData.status)) {
      nextErrors.status = 'Choose a valid application status.';
    }

    if (jobLink) {
      try {
        const url = new URL(jobLink);
        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Invalid protocol');
        }
        if (jobLink.length > 2048) {
          nextErrors.jobLink = 'Job link must be 2048 characters or fewer.';
        }
      } catch {
        nextErrors.jobLink = 'Enter a valid http or https URL.';
      }
    }

    if (formData.notes.trim().length > 2000) {
      nextErrors.notes = 'Notes must be 2000 characters or fewer.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await createApplication({
        ...formData,
        company: formData.company.trim(),
        role: formData.role.trim(),
        jobLink: formData.jobLink.trim(),
        notes: formData.notes.trim()
      });
      onAdd(res.data);
      setFormData({ company: '', role: '', status: 'applied', jobLink: '', notes: '' });
      setErrors({});
    } catch (err) {
      setSubmitError(
        err.response?.data?.error ||
        "Unable to add the application. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Add Application</h2>
      {submitError && (
        <p className="text-sm text-red-600 mb-3" role="alert">{submitError}</p>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {errors.company && <p className="text-sm text-red-600 sm:col-span-2">{errors.company}</p>}
        <input
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {errors.role && <p className="text-sm text-red-600 sm:col-span-2">{errors.role}</p>}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="rejected">Rejected</option>
          <option value="offer">Offer</option>
        </select>
        {errors.status && <p className="text-sm text-red-600 sm:col-span-2">{errors.status}</p>}
        <input
          name="jobLink"
          placeholder="Job Link"
          value={formData.jobLink}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {errors.jobLink && <p className="text-sm text-red-600 sm:col-span-2">{errors.jobLink}</p>}
        <input
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 sm:col-span-2"
        />
        {errors.notes && <p className="text-sm text-red-600 sm:col-span-2">{errors.notes}</p>}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="sm:col-span-2 bg-blue-600 text-white rounded-lg py-2 font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {isSubmitting ? 'Adding...' : 'Add Application'}
        </button>
      </div>
    </div>
  );
}

export default ApplicationForm;