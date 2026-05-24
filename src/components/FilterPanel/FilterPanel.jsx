import React, { useMemo, useState } from 'react';
import styles from './FilterPanel.module.css';

const STIPEND_VALUES = [0, 2000, 4000, 6000, 8000, 10000];
const DURATION_OPTIONS = ['1', '2', '3', '4', '6', '12', '24', '36'];
const PROFILE_OPTIONS = [
  '.NET Development',
  '3D Printing',
  'AI Agent Development',
  'Accounts',
  'Acting',
  'Aerospace Engineering',
  'Agriculture & Food Engineering',
  'Analytics',
  'Marketing',
  'Sales',
  'Design',
  'Software Development',
  'Data Science',
  'Human Resources'
];
const LOCATION_OPTIONS = [
  'Adilabad',
  'Agarahara',
  'Agartala',
  'Agonda',
  'Agra',
  'Ahmadnagar',
  'Ahmedabad',
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Pune',
  'Hyderabad',
  'Chennai',
  'Kolkata'
];

export default function FilterPanel({
  profileFilters,
  setProfileFilters,
  locationFilters,
  setLocationFilters,
  isWfh,
  setIsWfh,
  isPartTime,
  setIsPartTime,
  stipendFilter,
  setStipendFilter,
  durationFilter,
  setDurationFilter,
  clearAll
}) {
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [isDurationOpen, setIsDurationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [profileInput, setProfileInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [startDate, setStartDate] = useState('');

  const filteredProfiles = useMemo(
    () => PROFILE_OPTIONS.filter((profile) => profile.toLowerCase().includes(profileInput.toLowerCase())),
    [profileInput]
  );
  const filteredLocations = useMemo(
    () => LOCATION_OPTIONS.filter((location) => location.toLowerCase().includes(locationInput.toLowerCase())),
    [locationInput]
  );

  return (
    <aside className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2>Filters</h2>
      </div>

      <div className={styles.panelBody}>
        <div className={styles.fieldBlock}>
          <label className={styles.label}>Profile</label>
          <div
            className={`${styles.multiInput} ${isProfileOpen || profileFilters.length > 0 ? styles.active : ''}`}
            onClick={() => document.getElementById('profile-filter-input')?.focus()}
          >
            {profileFilters.map((profile) => (
              <span key={profile} className={styles.token}>
                {profile}
                <button
                  type="button"
                  className={styles.tokenClose}
                  onClick={(event) => {
                    event.stopPropagation();
                    setProfileFilters(profileFilters.filter((item) => item !== profile));
                  }}
                >
                  ×
                </button>
              </span>
            ))}
            <input
              id="profile-filter-input"
              type="text"
              value={profileInput}
              placeholder={profileFilters.length === 0 ? 'e.g. Marketing' : ''}
              onChange={(event) => {
                setProfileInput(event.target.value);
                setIsProfileOpen(true);
              }}
              onFocus={() => setIsProfileOpen(true)}
              onBlur={() => setTimeout(() => setIsProfileOpen(false), 200)}
              className={styles.inlineInput}
            />
          </div>
          {isProfileOpen && filteredProfiles.filter((profile) => !profileFilters.includes(profile)).length > 0 && (
            <div className={styles.dropdown}>
              {filteredProfiles
                .filter((profile) => !profileFilters.includes(profile))
                .map((profile) => (
                  <button
                    key={profile}
                    className={styles.dropdownItem}
                    onClick={() => {
                      setProfileFilters([...profileFilters, profile]);
                      setProfileInput('');
                      setIsProfileOpen(false);
                    }}
                  >
                    {profile}
                  </button>
                ))}
            </div>
          )}
        </div>

        <div className={styles.fieldBlock}>
          <label className={styles.label}>Location</label>
          <div
            className={`${styles.multiInput} ${isLocationOpen || locationFilters.length > 0 ? styles.active : ''}`}
            onClick={() => document.getElementById('location-filter-input')?.focus()}
          >
            {locationFilters.map((location) => (
              <span key={location} className={styles.token}>
                {location}
                <button
                  type="button"
                  className={styles.tokenClose}
                  onClick={(event) => {
                    event.stopPropagation();
                    setLocationFilters(locationFilters.filter((item) => item !== location));
                  }}
                >
                  ×
                </button>
              </span>
            ))}
            <input
              id="location-filter-input"
              type="text"
              value={locationInput}
              placeholder={locationFilters.length === 0 ? 'e.g. Delhi' : ''}
              onChange={(event) => {
                setLocationInput(event.target.value);
                setIsLocationOpen(true);
              }}
              onFocus={() => setIsLocationOpen(true)}
              onBlur={() => setTimeout(() => setIsLocationOpen(false), 200)}
              className={styles.inlineInput}
            />
          </div>
          {isLocationOpen && filteredLocations.filter((location) => !locationFilters.includes(location)).length > 0 && (
            <div className={styles.dropdown}>
              {filteredLocations
                .filter((location) => !locationFilters.includes(location))
                .map((location) => (
                  <button
                    key={location}
                    className={styles.dropdownItem}
                    onClick={() => {
                      setLocationFilters([...locationFilters, location]);
                      setLocationInput('');
                      setIsLocationOpen(false);
                    }}
                  >
                    {location}
                  </button>
                ))}
            </div>
          )}
        </div>

        <div className={styles.checkboxGroup}>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={isWfh} onChange={(event) => setIsWfh(event.target.checked)} />
            <span>Work from home</span>
          </label>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={isPartTime} onChange={(event) => setIsPartTime(event.target.checked)} />
            <span>Part-time</span>
          </label>
        </div>

        <div className={styles.fieldBlock}>
          <label className={styles.label}>Desired minimum monthly stipend (₹)</label>
          <input
            type="range"
            min="0"
            max="10000"
            step="2000"
            value={stipendFilter}
            onChange={(event) => setStipendFilter(Number(event.target.value))}
            className={styles.rangeInput}
          />
          <div className={styles.sliderMarks}>
            {STIPEND_VALUES.map((value) => (
              <button
                key={value}
                className={`${styles.sliderMark} ${value === stipendFilter ? styles.sliderMarkActive : ''}`}
                onClick={() => setStipendFilter(value)}
              >
                {value === 0 ? '0' : `${value / 1000}K`}
              </button>
            ))}
          </div>
        </div>

        <button className={styles.moreFiltersBtn} onClick={() => setShowMoreFilters(!showMoreFilters)}>
          {showMoreFilters ? 'View less filters' : 'View more filters'}
        </button>

        {showMoreFilters && (
          <div className={styles.moreFilters}>
            <div className={styles.fieldBlock}>
              <label className={styles.label}>Starting from (or after)</label>
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className={styles.simpleInput}
              />
            </div>

            <div className={styles.fieldBlock}>
              <label className={styles.label}>Max. duration (months)</label>
              <div
                className={`${styles.simpleSelect} ${isDurationOpen ? styles.active : ''}`}
                onClick={() => setIsDurationOpen(!isDurationOpen)}
              >
                <span className={durationFilter ? styles.selectedText : styles.placeholderText}>
                  {durationFilter ? (durationFilter === '1' ? '1 month' : `${durationFilter} months`) : 'Choose duration'}
                </span>
                <span className={styles.chevron}>⌄</span>
              </div>
              {isDurationOpen && (
                <div className={styles.dropdown}>
                  {DURATION_OPTIONS.map((option) => (
                    <button
                      key={option}
                      className={styles.dropdownItem}
                      onClick={() => {
                        setDurationFilter(option);
                        setIsDurationOpen(false);
                      }}
                    >
                      {option === '1' ? '1 month' : `${option} months`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className={styles.checkboxGroup}>
              <label className={styles.checkLabel}>
                <input type="checkbox" />
                <span>Internships with job offer</span>
              </label>
              <label className={styles.checkLabel}>
                <input type="checkbox" />
                <span>Fast response</span>
              </label>
              <label className={styles.checkLabel}>
                <input type="checkbox" />
                <span>Early applicant</span>
              </label>
              <label className={styles.checkLabel}>
                <input type="checkbox" />
                <span>Internships for women</span>
              </label>
            </div>
          </div>
        )}

        <div className={styles.clearRow}>
          <button className={styles.clearBtn} onClick={clearAll}>
            Clear all
          </button>
        </div>
      </div>
    </aside>
  );
}
