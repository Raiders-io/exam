# Events for the message broker service

## Important informations

- group: `exam-service`
- consumer: `exam-service-consumer`
- stream : `exam.events`
- events types naming convention : `exam.<type>`

## Events followed

- `auth.user.deleted`

## Events created

- `exam.question.submitted`
- `exam.question.deleted`
- `exam.created`
- `exam.paper.submitted`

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

## `exam.paper.submitted`

Published after an exam paper has been graded and saved. Draft answer updates do not publish this event.

Stream: `exam-paper-submitted-stream`

Payload:

```json
{
  "examPaperId": "<exam paper UUID>",
  "examId": "<exam UUID>",
  "examTitle": "<title snapshot>",
  "completedAt": "<ISO 8601 timestamp>",
  "studentId": "<user UUID>",
  "scorePercent": 85,
  "earnedPoints": 17,
  "totalPoints": 20
}
```

`scorePercent` is an integer from 0 to 100 (0 when the exam has no points). `earnedPoints` and `totalPoints` are the raw grading values. `examPaperId` is stable for a submission and should be used by consumers as an idempotency key.
