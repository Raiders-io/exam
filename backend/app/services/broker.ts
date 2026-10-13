import { Broker } from "@yosone/broker"
import { consume } from "@yosone/broker"
import { LOGLEVEL } from "@yosone/broker"
import type { QuestionSubmittedEvent} from "#events/examEvents"
import type { ExamCreatedEvent} from "#events/examEvents"
import type { ExamPaperPassedEvent} from "#events/examEvents"


export const initBroker = () => {
Broker.init({
    group: process.env.CONSUMER_GROUP || "exam-service",
    consumer: process.env.CONSUMER_NAME || "exam-service-consumer",
    redisUrl: process.env.REDIS_URL + ':' + process.env.REDIS_PORT || "redis://localhost:6379",
    logLevel: LOGLEVEL.ERROR + 1, // SEB ????????????
})
console.log(Broker.getGroup() + " is running with consumer " + Broker.getConsumer())
//console.log("Redis URL: " + Broker.getRedisUrl()) SEB ????
console.log("Log level: " + Broker.getLogLevel())

const consumeQuestionSubmitted = consume("examauthoring-stream").
on("exam.question.submitted", async (event: QuestionSubmittedEvent) => {
    console.log("Received event: " + event.type)
    console.log("Payload: " + JSON.stringify(event.payload))
})

const consumeExamCreated = consume("examauthoring-stream").
on("exam.created", async (event: ExamCreatedEvent) => {
    console.log("Received event: " + event.type)
    console.log("Payload: " + JSON.stringify(event.payload))
})

const consumeExamPaperPassed = consume("examauthoring-stream").
on("exam.paper.passed", async (event: ExamPaperPassedEvent) => {
    console.log("Received event: " + event.type)
    console.log("Payload: " + JSON.stringify(event.payload))
})

consumeQuestionSubmitted.start()
consumeExamCreated.start()
consumeExamPaperPassed.start()
}