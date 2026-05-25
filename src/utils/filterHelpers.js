/**
 * Pure functions for filtering internships.
 */

/**
 * Checks if a single internship matches the given search query.
 * Matches against profile name and company name.
 */
function matchesSearchQuery(internship, query) {
  if (!query) return true;
  const cleanQuery = query.trim().toLowerCase();
  const profileName = (internship.profile_name || '').toLowerCase();
  const companyName = (internship.company_name || '').toLowerCase();
  
  return profileName.includes(cleanQuery) || companyName.includes(cleanQuery);
}

/**
 * Checks if a single internship matches selected profile categories.
 * Substring matching allows grouping multiple variations (e.g. "Design" matches "UI/UX Design", "Graphic Design").
 */
function matchesProfiles(internship, selectedProfiles) {
  if (!selectedProfiles || selectedProfiles.length === 0) return true;
  
  const profileName = (internship.profile_name || '').toLowerCase();
  
  return selectedProfiles.some(profile => {
    const cleanProfile = profile.toLowerCase();
    
    // Custom mapping rules for cleaner group matches
    if (cleanProfile === 'development') {
      return (
        profileName.includes('development') || 
        profileName.includes('developer') || 
        profileName.includes('software') || 
        profileName.includes('devops') || 
        profileName.includes('backend') || 
        profileName.includes('frontend') || 
        profileName.includes('python') || 
        profileName.includes('app') || 
        profileName.includes('flutter') ||
        profileName.includes('cyber security')
      );
    }
    
    if (cleanProfile === 'design') {
      return (
        profileName.includes('design') || 
        profileName.includes('designer') || 
        profileName.includes('video') || 
        profileName.includes('animation') || 
        profileName.includes('creative')
      );
    }
    
    if (cleanProfile === 'marketing') {
      return (
        profileName.includes('marketing') || 
        profileName.includes('seo') || 
        profileName.includes('product') ||
        profileName.includes('e-commerce') ||
        profileName.includes('brand')
      );
    }
    
    if (cleanProfile === 'writing') {
      return (
        profileName.includes('writing') || 
        profileName.includes('writer') || 
        profileName.includes('journalism')
      );
    }

    if (cleanProfile === 'finance') {
      return (
        profileName.includes('finance') || 
        profileName.includes('equity') || 
        profileName.includes('analyst')
      );
    }

    if (cleanProfile === 'hr & operations') {
      return (
        profileName.includes('hr') || 
        profileName.includes('recruiter') || 
        profileName.includes('success') || 
        profileName.includes('operations')
      );
    }
    
    return profileName.includes(cleanProfile);
  });
}

/**
 * Checks if a single internship matches selected locations.
 * Matches any of the items in the selected locations. Handles "Work from Home" specifically.
 */
function matchesLocations(internship, selectedLocations) {
  if (!selectedLocations || selectedLocations.length === 0) return true;
  
  const internshipLocs = (internship.locations || []).map(loc => loc.toLowerCase());
  
  return selectedLocations.some(selectedLoc => {
    const cleanSelectedLoc = selectedLoc.toLowerCase();
    
    if (cleanSelectedLoc === 'work from home') {
      return internshipLocs.includes('work from home') || internshipLocs.includes('remote');
    }
    
    return internshipLocs.some(loc => loc.includes(cleanSelectedLoc));
  });
}

function matchesBooleanFlag(internship, filterEnabled, internshipKey) {
  if (!filterEnabled) return true;
  return Boolean(internship[internshipKey]);
}

/**
 * Checks if a single internship matches within the maximum duration.
 */
function matchesDuration(internship, maxDuration) {
  if (!maxDuration) return true;
  return (internship.duration || 0) <= maxDuration;
}

/**
 * Checks if a single internship's stipend matches the minimum required stipend.
 */
function matchesStipend(internship, minStipend) {
  if (!minStipend || minStipend === 0) return true;
  
  const stipend = internship.stipend;
  if (!stipend || stipend.type === 'unpaid') {
    return false; // Minimum stipend requested, but this is unpaid
  }
  
  if (stipend.type === 'fixed') {
    return stipend.amount >= minStipend;
  }
  
  if (stipend.type === 'range') {
    // If maximum possible range stipend is >= minStipend, it is a valid match
    return stipend.max >= minStipend;
  }
  
  return false;
}

/**
 * Filters the internship array based on the current active filter states.
 * This is a PURE function, returns a new array.
 * 
 * @param {Array} internships - List of all internships
 * @param {Object} filters - The filter configuration object
 * @returns {Array} Filtered list of internships
 */
export function filterInternships(internships, filters) {
  if (!internships) return [];
  if (!filters) return internships;
  
  return internships.filter(internship => {
    return (
      matchesSearchQuery(internship, filters.searchQuery) &&
      matchesProfiles(internship, filters.profiles) &&
      matchesLocations(internship, filters.locations) &&
      matchesDuration(internship, filters.duration) &&
      matchesStipend(internship, filters.stipend) &&
      (!filters.workFromHome || matchesLocations(internship, ['Work from Home'])) &&
      matchesBooleanFlag(internship, filters.partTime, 'part_time') &&
      matchesBooleanFlag(internship, filters.jobOffer, 'job_offer') &&
      matchesBooleanFlag(internship, filters.fastResponse, 'fast_response') &&
      matchesBooleanFlag(internship, filters.earlyApplicant, 'early_applicant') &&
      matchesBooleanFlag(internship, filters.forWomen, 'for_women')
    );
  });
}
