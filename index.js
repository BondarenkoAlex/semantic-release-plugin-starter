import verify from "./lib/verify";
import {analyzeCommits as analyzeCommitsLibrary} from "./lib/analyze-commits";

let verified;

async function verifyConditions(pluginConfig) {
    const errors = await verify(pluginConfig);
    if (errors.length > 0) {
        throw new AggregateError(errors);
    }
    verified = true;
}

async function analyzeCommits(pluginConfig, context) {
    // Code executed in analyzeCommits phase
    await analyzeCommitsLibrary(pluginConfig, context);
}

async function verifyRelease(pluginConfig, context) {
    // Code executed in verifyRelease phase
}

async function generateNotes(pluginConfig, context) {
    // Code executed in generateNotes phase
}

async function addChannel(pluginConfig, context) {
    // Code executed in addChannel phase
}

async function prepare(pluginConfig, context) {
    // Code executed in prepare phase
}

async function publish(pluginConfig, context) {
    // Code executed in publish phase
}

async function success(pluginConfig, context) {
    // Code executed in success phase
}

async function fail(pluginConfig, context) {
    // Code executed in fail phase
}

export {verifyConditions, verifyRelease, generateNotes, addChannel, prepare, publish, success, fail};















