/**
 * Correspondance clinique pour la classification en 5 stades de sévérité
 * de la rétinopathie diabétique (RD), selon l'échelle internationale (APTOS-2019).
 */
export const DR_GRADES = {
  0: {
    grade: 0,
    label: 'Aucune RD',
    fullTitle: 'Stade 0 : Aucune rétinopathie apparente',
    description:
      'Aucune anomalie rétinienne visible (microanévrismes, hémorragies ou exsudats) détectée.',
    severity: 'none',
  },
  1: {
    grade: 1,
    label: 'Légère',
    fullTitle: 'Stade 1 : RD non proliférante légère',
    description:
      'Présence de microanévrismes uniquement. Atteinte précoce justifiant une surveillance régulière.',
    severity: 'low',
  },
  2: {
    grade: 2,
    label: 'Modérée',
    fullTitle: 'Stade 2 : RD non proliférante modérée',
    description:
      'Anomalies plus étendues que de simples microanévrismes (hémorragies rétiniennes ou exsudats secs), sans atteindre le stade sévère.',
    severity: 'moderate',
  },
  3: {
    grade: 3,
    label: 'Sévère',
    fullTitle: 'Stade 3 : RD non proliférante sévère',
    description:
      'Hémorragies intrarétiniennes étendues, dilatation veineuse en chapelet ou anomalies microvasculaires intrarétiniennes (AMIR) marquées.',
    severity: 'high',
  },
  4: {
    grade: 4,
    label: 'Proliférante',
    fullTitle: 'Stade 4 : RD proliférante',
    description:
      'Néovascularisation et/ou hémorragie vitréenne ou prérétinienne. Risque élevé de perte visuelle nécessitant une prise en charge spécialisée rapide.',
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
