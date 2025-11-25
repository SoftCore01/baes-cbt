export function assignQuestionType() {
    const questionTypeArray = ['A', 'B', 'C', 'D', 'E'];
    const randomIndex = Math.floor(Math.random() * questionTypeArray.length);
    return questionTypeArray[randomIndex];
}
