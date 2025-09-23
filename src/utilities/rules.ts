export function mapRules(rulesArray: any[] = []) {
  const rulesObj: Record<string, any> = {}
  rulesArray.forEach((rule) => {
    if (rule.type === 'pattern') {
      rulesObj.pattern = {
        value: new RegExp(rule.patternValue),
        message: rule.message,
      }
    } else {
      rulesObj[rule.type] = {
        value: rule.value || rule.requiredValue,
        message: rule.message,
      }
    }
  })
  return rulesObj
}
