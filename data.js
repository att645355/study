// بيانات المواد والمحاضرات. المحتوى الحقيقي بيتضاف هنا من ملفات المعيد.
// lecture: { id, title, video: "رابط أو ID يوتيوب", summary: [blocks], quiz: { pass: 70, questions: [...] } }
// block: {t:"h",x:"عنوان"} {t:"p",x:"نص"} {t:"ul",x:["..",".."]} {t:"f",x:"معادلة LaTeX"} {t:"n",x:"ملحوظة"}
// question: { q:"السؤال", o:["أ","ب","ج","د"], a:0, why:"سبب الإجابة" }
window.STUDY = {
  subjects: [
    { id: "math0", title: "Math 0", ar: "رياضة 0", active: true,
      lectures: [
        { id: 1, title: "المحاضرة 1", video: "", summary: null, quiz: null },
        { id: 2, title: "المحاضرة 2", video: "", summary: null, quiz: null },
        { id: 3, title: "المحاضرة 3", video: "", summary: null, quiz: null }
      ] },
    { id: "math1", title: "Math 1", ar: "رياضة 1", lectures: [] },
    { id: "intro", title: "Intro to Computers", ar: "مقدمة في الحاسب", lectures: [] },
    { id: "physics", title: "Physics", ar: "فيزياء", lectures: [] },
    { id: "creative", title: "Creative Thinking", ar: "التفكير الإبداعي", lectures: [] },
    { id: "report", title: "Report Writing", ar: "كتابة التقارير", lectures: [] }
  ]
};
