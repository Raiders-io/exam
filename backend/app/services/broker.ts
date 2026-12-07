import { Broker } from '@yosone/broker'
import { consume } from '@yosone/broker'
import { LOGLEVEL } from '@yosone/broker'
import type { AuthUserDeletedEvent, QuestionDeletedEvent, QuestionSubmittedEvent } from '#services/exam_event_contracts'
import type { ExamCreatedEvent } from '#services/exam_event_contracts'
import { EXAM_PAPER_SUBMITTED_STREAM } from '#services/exam_event_contracts'

export const initBroker = () => {
  Broker.init({
    group: process.env.CONSUMER_GROUP ?? 'exam-service',
    consumer: process.env.CONSUMER_NAME ?? 'exam-service-consumer',
    redisUrl: process.env.REDIS_URL + ':' + process.env.REDIS_PORT || 'redis://localhost:6379',
    logLevel: LOGLEVEL.INFO,
  })
  console.log(Broker.getGroup() + ' is running with consumer ' + Broker.getConsumer())
  console.log('Log level: ' + Broker.getLogLevel())

  const consumeExam = consume('examauthoring-stream')
    .on('exam.question.submitted', async (event: QuestionSubmittedEvent) => {
      console.log('Received event: ' + event.type)
      console.log('Payload: ' + JSON.stringify(event.payload))
    })
    .on('exam.question.deleted', async (event: QuestionDeletedEvent) => {
      console.log('Received event: ' + event.type)
      console.log('Payload: ' + JSON.stringify(event.payload))
    })
    .on('exam.created', async (event: ExamCreatedEvent) => {
      console.log('Received event: ' + event.type)
      console.log('Payload: ' + JSON.stringify(event.payload))
    })
  consumeExam.start()

  consume(EXAM_PAPER_SUBMITTED_STREAM)
    .on('exam.paper.submitted', async (event) => {
      console.log('Received event: ' + event.type)
      console.log('Payload: ' + JSON.stringify(event.payload))
    })
    .start()

  consume('auth.events')
    .on('auth.user.deleted', async (event: AuthUserDeletedEvent) => {
      console.log('Received event: ' + event.type)
    })
    .start()
}
