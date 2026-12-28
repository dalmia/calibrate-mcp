// Auto-generated at build time
export const toolNames: Array<{ name: string; description: string }>= [
  {
    "name": "verify-agent-connection",
    "description": "Verify that a connection-type agent responds. Optionally pass a model to verify it before benchmarking. The endpoint and headers come from the agent's stored config; a successful check is recorded on the agent.\n"
  },
  {
    "name": "resolve-agent-names",
    "description": "Map human-friendly agent names to UUIDs within the caller's org. Each\nname resolves to at most one agent; unknown names are returned under\nnot_found. Use this before run-agent-tests when you have names instead\nof UUIDs. Does not create or modify agents.\n"
  },
  {
    "name": "create-agent",
    "description": "Create a new agent in the caller's organization. Provide the agent's\nname, type, and config. Returns the created agent including its UUID.\nRequires a Calibrate API key (CALIBRATE_API_KEY).\n"
  },
  {
    "name": "list-agents",
    "description": "List every agent in the caller's organization. Returns each agent's\nUUID, name, type, and config. Use this to discover which agents exist\nbefore resolving names or launching test runs. Requires a Calibrate\nAPI key (CALIBRATE_API_KEY).\n"
  },
  {
    "name": "get-agent",
    "description": "Fetch a single agent by UUID within the caller's org. Returns the\nagent's name, type, and config. Fails with 404 if the agent does not\nexist or belongs to another org.\n"
  },
  {
    "name": "update-agent",
    "description": "Update an existing agent by UUID within the caller's org. Supply the\nfields to change (name, type, config). Returns the updated agent.\nFails with 404 if the agent does not exist or belongs to another org.\n"
  },
  {
    "name": "list-agent-evaluators",
    "description": "List the evaluators linked to an agent, most recently linked first.\nReturns each evaluator's UUID, name, type, and live version summary.\n"
  },
  {
    "name": "link-evaluators-to-agent",
    "description": "Link one or more evaluators to an agent, skipping any already linked.\nEach evaluator must be one you created or a built-in default, and the\nagent must be in your workspace.\n"
  },
  {
    "name": "update-agent-evaluator-trace-variables",
    "description": "Choose which part of a trace fills each variable of an evaluator linked\nto an agent, replacing any earlier choices. Each value is input,\noutput.response, output.tool_calls, labels, conversation_id, message_id,\nfeedback.comment, metadata.<key>, or fixed:<value> for text typed once and\nused unchanged for every trace. Traces are scored by the evaluator once every\nvariable has a value.\n"
  },
  {
    "name": "bulk-create-tests",
    "description": "Create multiple tests in the caller's organization in one call. Provide\na list of test definitions (name, type, config). Returns the created\ntests including their UUIDs.\n"
  },
  {
    "name": "create-test",
    "description": "Create a new test in the caller's organization. Provide the test's\nname, type, and config. Returns the created test including its UUID.\nRequires a Calibrate API key (CALIBRATE_API_KEY).\n"
  },
  {
    "name": "list-tests",
    "description": "List every test in the caller's organization. Returns each test's\nUUID, name, type, and config. Use this to discover which tests exist\nbefore creating runs.\n"
  },
  {
    "name": "get-test",
    "description": "Fetch a single test by UUID within the caller's org. Returns the\ntest's name, type, and config. Fails with 404 if the test does not\nexist or belongs to another org.\n"
  },
  {
    "name": "update-test",
    "description": "Update an existing test by UUID within the caller's org. Supply the\nfields to change (name, config). Returns the updated test. Fails with\n404 if the test does not exist or belongs to another org.\n"
  },
  {
    "name": "link-tests-to-agent",
    "description": "Link one or more existing tests to an agent so they run together. Tests already linked are skipped. The agent and every test must be in your workspace.\n"
  },
  {
    "name": "list-agent-tests",
    "description": "List the tests linked to an agent.\n"
  },
  {
    "name": "list-agent-test-runs",
    "description": "List an agent's test and benchmark runs, most recently created first, with their status and results.\n"
  },
  {
    "name": "bulk-unlink-agent-tests",
    "description": "Remove one or more tests from an agent in a single call. The tests\nthemselves are kept and stay available to other agents; only the links\nto this agent go. Tests that were not linked are skipped, so\ndeleted_count can be lower than the number of ids sent. Fails with 404\nwhen the agent is not in the caller's org and 400 when test_uuids is\nempty.\n"
  },
  {
    "name": "run-agent-tests",
    "description": "Start a background LLM unit-test job for one agent. Runs all tests\nlinked to the agent unless test_uuids is provided. Returns a task_id\nto poll with get-agent-test-run. The agent must belong to the caller's\norg and have a verified connection; otherwise the call fails with 400\nor 404.\n"
  },
  {
    "name": "run-agent-tests-batch",
    "description": "Launch one test job per agent in the caller's org. Optionally restrict\nto agent_names; omit or pass an empty list to run every org agent.\nAgents with no linked tests or an unverified connection are skipped\n(reported under skipped) rather than failing the batch. Returns\ntask_id values to poll with get-agent-test-run.\n"
  },
  {
    "name": "get-agent-test-run",
    "description": "Poll the status and results of an agent test run by task_id. Returns\nqueued, in_progress, completed, failed, or aborted status. When\ncompleted, includes per-test-case pass/fail results and evaluator\njudgments. Use the task_id from run-agent-tests or\nrun-agent-tests-batch.\n"
  },
  {
    "name": "get-agent-test-case-result",
    "description": "Fetch the full result of one test case in a run, including the\nconversation, the agent's output and each evaluator's reasoning. Pass\nthe model query param for a benchmark, which runs every test once per\nmodel. Use with mode=summary on get-agent-test-run, which returns\nlight rows without this detail.\n"
  },
  {
    "name": "run-agent-benchmark",
    "description": "Start a multi-model benchmark over an agent's linked tests as a background job. Optionally restrict to a subset of linked tests. Returns a task_id to poll with get-agent-benchmark.\n"
  },
  {
    "name": "get-agent-benchmark",
    "description": "Get the results of a benchmark run, including per-model scores and the leaderboard.\n"
  },
  {
    "name": "create-evaluator",
    "description": "Create an evaluator and its first version, which is set live. An evaluator judges an output against a prompt and rubric.\n"
  },
  {
    "name": "list-evaluators",
    "description": "List your evaluators. Optionally filter by what they judge or their modality, and include the built-in defaults.\n"
  },
  {
    "name": "get-evaluator",
    "description": "Get one evaluator with its full version history.\n"
  },
  {
    "name": "create-evaluator-version",
    "description": "Add a new version to an evaluator you created, optionally making it live. The variable names must match the previous version.\n"
  },
  {
    "name": "create-dataset",
    "description": "Create an empty STT or TTS dataset in the caller's org. The name must\nbe unique in the workspace (409 otherwise). Add items separately.\n"
  },
  {
    "name": "get-dataset",
    "description": "Get one dataset in the caller's org with all of its items, each with\na download link for its audio (STT) and its text.\n"
  },
  {
    "name": "upload-dataset-item",
    "description": "Append one item to a dataset in the caller's org. For an STT dataset,\nsend a WAV clip (at most 25 MB and 10 minutes) with its ground-truth\ntranscript. For a TTS dataset, send only the text.\n"
  },
  {
    "name": "create-annotation-task",
    "description": "Create an annotation task for labelling items against evaluators. Optionally link evaluators in order.\n"
  },
  {
    "name": "list-annotation-tasks",
    "description": "List your annotation tasks with their linked evaluators.\n"
  },
  {
    "name": "get-annotation-task",
    "description": "Get one annotation task with its evaluators, items, and labelling jobs.\n"
  },
  {
    "name": "set-task-evaluators",
    "description": "Replace the task's linked evaluators with exactly the given ordered\nset: new ids are linked, omitted ids are unlinked, and the list order\nsets their display position. Send an empty list to unlink all. Each\nevaluator must be one you created or a built-in default, and the task\nmust be in your workspace.\n"
  },
  {
    "name": "add-annotation-items",
    "description": "Bulk-create items in an annotation task, optionally seeding human annotations.\n"
  },
  {
    "name": "update-annotation-items",
    "description": "Bulk-update item payloads in an annotation task.\n"
  },
  {
    "name": "create-labelling-jobs",
    "description": "Assign items to annotators, creating one labelling job per annotator. Each job comes back with a public_token for the annotator's labelling link.\n"
  },
  {
    "name": "run-annotation-evaluators",
    "description": "Run one or more of a task's evaluators over its items as a background job. Returns a job_uuid to poll with get-annotation-evaluator-run.\n"
  },
  {
    "name": "get-annotation-evaluator-run",
    "description": "Get one evaluator-run job with its results and human-agreement summary.\n"
  },
  {
    "name": "get-annotation-agreement",
    "description": "Get human-vs-human and human-vs-evaluator agreement metrics for a task, with a chance-corrected kappa for each evaluator.\n"
  },
  {
    "name": "get-annotation-summary",
    "description": "Get a paginated summary table for a task, with each item's evaluator values and human labels.\n"
  },
  {
    "name": "create-annotator",
    "description": "Create an annotator, a human labeller who can be assigned annotation tasks.\n"
  },
  {
    "name": "list-annotators",
    "description": "List your annotators with their job counts and agreement scores.\n"
  },
  {
    "name": "update-annotator",
    "description": "Rename an annotator in your workspace.\n"
  },
  {
    "name": "get-current-workspace",
    "description": "Get the workspace the caller's API key belongs to, as its ID and\nname. Put the ID at the front of a Calibrate web address to link\nstraight to something in that workspace, as in `/<uuid>/tests`.\nWithout it, a link opens whichever workspace the reader looked at\nlast. Requires a Calibrate API key (CALIBRATE_API_KEY).\n"
  },
  {
    "name": "create-trace",
    "description": "Store one production agent turn against an agent in the caller's org:\nthe conversation history as input, what the agent produced as output,\nand optional metadata and feedback. Use this to capture live traffic for later\nreview and conversion into tests. Fails with 429 once the workspace\nhits its trace limit.\n"
  },
  {
    "name": "list-traces",
    "description": "List the traces in the caller's org, newest first, one page at a\ntime. Each trace carries a short preview of its last user message\nand reply, its tool calls and labels, and the scores from its\nlatest scoring run with each evaluator's reasoning and evaluator\nversion. Filter by agent, label, creation time, text, or score.\nSet include_content to also get each trace's full input, output\nand metadata.\n"
  },
  {
    "name": "set-trace-feedback",
    "description": "Mark whether the agent's output on one trace was correct, with an\noptional comment. Replaces any earlier feedback on that trace.\nSend is_correct as null to clear it.\n"
  }
];
