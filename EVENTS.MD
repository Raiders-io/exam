# Events for the message broker service

Events followed :

- none

Events created :

- `exam.question.submitted`
- `exam.question.deleted`
- `exam.created`
- `exam.paper.passed`

## `exam.question.submitted`

Published when a question is added to an exam.

payload :

```json
{
  questionId: question.id,
  submissionDate: ,
}
```

## `exam.question.deleted`

Published when a question is deleted from an exam.

payload :

```json
{
  questionId: question.id,
  submissionDate: ,
}
```

## `exam.created`

Published when the creation of an exam is validated.

payload :

```json
{
  examId: exam.id,
  examTitle: exam.title,
  examCreationdate: ,
  authorId: ,
  relatedLesson: exam.lessonRelatedId,
}
```

## `exam.paper.passed`

Published when an exam is passed.

payload :

```json
{
  examId: examPaper.examId,
  examtitle: examPaper.exam?.title ?? "Unknown Title",
  examPaperDate: ,
  studentId: ,
  score: examPaper.score,
}
```