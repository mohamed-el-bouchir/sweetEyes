/**
 * Clinical mapping for 5-class diabetic retinopathy (DR) severity grading
 * based on the International Clinical Diabetic Retinopathy Disease Severity Scale
 * used in the APTOS-2019 dataset.
 */
export const DR_GRADES = {
  0: {
    grade: 0,
    label: 'No DR',
    fullTitle: 'Grade 0: No Apparent Retinopathy',
    description:
      'No visible retinal abnormalities such as microaneurysms, hemorrhages, or exudates detected.',
    severity: 'none',
  },
  1: {
    grade: 1,
    label: 'Mild',
    fullTitle: 'Grade 1: Mild Non-Proliferative DR',
    description:
      'Presence of microaneurysms only. Early-stage retinal changes that warrant routine monitoring.',
    severity: 'low',
  },
  2: {
    grade: 2,
    label: 'Moderate',
    fullTitle: 'Grade 2: Moderate Non-Proliferative DR',
    description:
      'More than just microaneurysms, such as retinal hemorrhages or hard exudates, but less than severe NPDR.',
    severity: 'moderate',
  },
  3: {
    grade: 3,
    label: 'Severe',
    fullTitle: 'Grade 3: Severe Non-Proliferative DR',
    description:
      'Extensive intraretinal hemorrhages, venous beading, or prominent intraretinal microvascular abnormalities (IRMA).',
    severity: 'high',
  },
  4: {
    grade: 4,
    label: 'Proliferative',
    fullTitle: 'Grade 4: Proliferative DR',
    description:
      'Neovascularization and/or vitreous or preretinal hemorrhage. High risk of vision loss requiring prompt specialist evaluation.',
    severity: 'critical',
  },
};

export function getGradeInfo(grade) {
  const numericGrade = Number(grade);
  if (Number.isInteger(numericGrade) && DR_GRADES[numericGrade]) {
    return DR_GRADES[numericGrade];
  }
  return null;
}
