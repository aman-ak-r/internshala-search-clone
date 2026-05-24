import React, { useMemo, useState } from 'react';
import { Search, SearchX } from 'lucide-react';
import useInternships from '../hooks/useInternships';
import FilterPanel from '../components/FilterPanel/FilterPanel';
import InternshipCard from '../components/InternshipCard/InternshipCard';
import styles from './SearchPage.module.css';

export default function SearchPage() {
  const { internships, loading } = useInternships();
  const [profileFilters, setProfileFilters] = useState([]);
  const [locationFilters, setLocationFilters] = useState([]);
  const [isWfh, setIsWfh] = useState(false);
  const [isPartTime, setIsPartTime] = useState(false);
  const [stipendFilter, setStipendFilter] = useState(0);
  const [durationFilter, setDurationFilter] = useState('');
  const [keywordFilter, setKeywordFilter] = useState('');
  const [keywordInput, setKeywordInput] = useState('');
  const [isKeywordFocused, setIsKeywordFocused] = useState(false);

  const filteredInternships = useMemo(() => {
    return internships.filter((internship) => {
      if (profileFilters.length > 0) {
        const matchesProfile = profileFilters.some((filter) =>
          internship.profile_name.toLowerCase().includes(filter.toLowerCase())
        );
        if (!matchesProfile) return false;
      }

      if (locationFilters.length > 0) {
        const matchesLocation = locationFilters.some((filter) =>
          internship.location_names.some((location) =>
            location.toLowerCase().includes(filter.toLowerCase())
          )
        );
        if (!matchesLocation) return false;
      }

      if (isWfh && !internship.work_from_home) return false;
      if (isPartTime && !internship.part_time) return false;

      if (stipendFilter > 0) {
        if (!internship.stipend?.salaryValue1 || internship.stipend.salaryValue1 < stipendFilter) {
          return false;
        }
      }

      if (durationFilter) {
        const maxDuration = Number(durationFilter);
        const durationMatch = internship.duration.match(/(\d+)/);
        if (durationMatch && Number(durationMatch[1]) > maxDuration) {
          return false;
        }
      }

      if (keywordFilter) {
        const keyword = keywordFilter.toLowerCase();
        const matchesKeyword =
          internship.title.toLowerCase().includes(keyword) ||
          internship.company_name.toLowerCase().includes(keyword) ||
          internship.profile_name.toLowerCase().includes(keyword) ||
          internship.location_names.some((location) => location.toLowerCase().includes(keyword));

        if (!matchesKeyword) return false;
      }

      return true;
    });
  }, [internships, profileFilters, locationFilters, isWfh, isPartTime, stipendFilter, durationFilter, keywordFilter]);

  const clearAll = () => {
    setProfileFilters([]);
    setLocationFilters([]);
    setIsWfh(false);
    setIsPartTime(false);
    setStipendFilter(0);
    setDurationFilter('');
    setKeywordFilter('');
    setKeywordInput('');
  };

  const handleKeywordSearch = () => {
    setKeywordFilter(keywordInput);
  };

  const handleKeywordKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleKeywordSearch();
    }
  };

  const renderSkeletons = () => (
    <div className={styles.cardsList}>
      {[1, 2, 3].map((n) => (
        <div key={n} className={`${styles.skeletonCard} shimmer`}>
          <div className={styles.skeletonHeader}>
            <div className={styles.skeletonTextGroup}>
              <div className={styles.skeletonTitle}></div>
              <div className={styles.skeletonCompany}></div>
            </div>
            <div className={styles.skeletonAvatar}></div>
          </div>
          <div className={styles.skeletonMetaRow}>
            <div className={styles.skeletonTag}></div>
            <div className={styles.skeletonTag}></div>
            <div className={styles.skeletonTag}></div>
          </div>
          <div className={styles.skeletonDescription}></div>
          <div className={styles.skeletonFooter}>
            <div className={styles.skeletonPill}></div>
            <div className={styles.skeletonPill}></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <main className={styles.mainLayout}>
      <div className={styles.container}>
        <div className={styles.contentLayout}>
          <aside className={styles.sidebar}>
            <div className={styles.breadcrumbBox}>
              <span className={styles.breadcrumbLink}>Home</span>
              <span className={styles.breadcrumbSlash}>/</span>
              <span className={styles.breadcrumbCurrent}>Internships</span>
            </div>

            <FilterPanel
              profileFilters={profileFilters}
              setProfileFilters={setProfileFilters}
              locationFilters={locationFilters}
              setLocationFilters={setLocationFilters}
              isWfh={isWfh}
              setIsWfh={setIsWfh}
              isPartTime={isPartTime}
              setIsPartTime={setIsPartTime}
              stipendFilter={stipendFilter}
              setStipendFilter={setStipendFilter}
              durationFilter={durationFilter}
              setDurationFilter={setDurationFilter}
              clearAll={clearAll}
            />

            <div className={styles.keywordCard}>
              <div className={styles.keywordHeader}>Keyword Search</div>
              <div className={styles.keywordBody}>
                <div className={styles.keywordInputWrap}>
                  {isKeywordFocused && (
                    <div className={styles.keywordTooltip}>
                      Search by category, location or company name.
                    </div>
                  )}
                  <input
                    type="text"
                    placeholder="e.g. Design, Mumbai, Infosys"
                    value={keywordInput}
                    onChange={(event) => setKeywordInput(event.target.value)}
                    onKeyDown={handleKeywordKeyDown}
                    onFocus={() => setIsKeywordFocused(true)}
                    onBlur={() => setIsKeywordFocused(false)}
                    className={styles.keywordInput}
                  />
                  <button className={styles.keywordButton} onClick={handleKeywordSearch}>
                    <Search size={16} />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <section className={styles.resultsSection}>
            <div className={styles.resultsHeader}>
              <h1 className={styles.title}>
                {loading ? 'Searching internships...' : `${filteredInternships.length} Total Internships`}
              </h1>
              <p className={styles.subtitle}>Latest Summer Internships in India</p>
            </div>

            {loading ? (
              renderSkeletons()
            ) : filteredInternships.length === 0 ? (
              <div className={styles.emptyState}>
                <SearchX size={54} className={styles.emptyIcon} />
                <p>No internships match your filters.</p>
              </div>
            ) : (
              <div className={styles.cardsList}>
                {filteredInternships.map((internship) => (
                  <InternshipCard key={internship.id} internship={internship} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
