# Semantic Release Plugin Starter

A starter template for creating semantic-release plugins with example implementations of all plugin lifecycle phases.

## Description

This plugin demonstrates how to create your own semantic-release plugin. It includes examples of implementing the main phases of the versioning lifecycle:

- **verifyConditions** - verify plugin configuration and environment
- **analyzeCommits** - analyze commits to determine release type
- **verifyRelease** - verify readiness for release
- **generateNotes** - generate release notes
- **addChannel** - add release channel
- **prepare** - prepare for publishing
- **publish** - publish release
- **success** - handle successful release
- **fail** - handle release errors

## Project Structure

```
├── index.js                        # Main plugin file with all function exports
├── lib/
│   ├── verify.js                   # Configuration validation
│   ├── analyze-commits.js          # Commits analysis
│   ├── utils.js                    # Utilities (isString, isEmpty)
│   ├── get-error.js                # Error definition retrieval
│   └── definitions/
│       └── errors.js               # Error definitions
├── tests/
│   └── verify.test.js              # Unit tests
├── package.json                    # Package configuration
└── README.md                       # This file
```

## Installation

Install the plugin in your project:

```bash
npm install semantic-release-plugin-starter
```

## Usage

Add the plugin to your `semantic-release` configuration. Create a `.releaserc` file or add configuration to `package.json`:

### Option 1: `.releaserc` file

```json
{
  "plugins": [
    [
      "semantic-release-plugin-starter",
      {
        "myConfigValue": "my-config-value"
      }
    ]
  ]
}
```

### Option 2: `package.json`

```json
{
  "release": {
    "plugins": [
      [
        "semantic-release-plugin-starter",
        {
          "myConfigValue": "my-config-value"
        }
      ]
    ]
  }
}
```

## Configuration

### Plugin Options

- **myConfigValue** (required, string) - Example configuration parameter. Cannot be empty.

## Usage Example with Other Plugins

```json
{
  "plugins": [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    [
      "semantic-release-plugin-starter",
      {
        "myConfigValue": "custom-value"
      }
    ],
    "@semantic-release/npm",
    "@semantic-release/github"
  ]
}
```

## Development

### Plugin Phases

#### verifyConditions(pluginConfig)
Called before the release process starts. Verifies plugin configuration and throws `AggregateError` on validation errors.

```javascript
async function verifyConditions(pluginConfig) {
    const errors = await verify(pluginConfig);
    if (errors.length > 0) {
        throw new AggregateError(errors);
    }
    verified = true;
}
```

#### analyzeCommits(pluginConfig, context)
Analyzes commits to determine versioning type.

```javascript
async function analyzeCommits(pluginConfig, context) {
    const {commits, logger, options} = context;
    // Your commit analysis code
}
```

#### verifyRelease(pluginConfig, context)
Verifies readiness for release.

```javascript
async function verifyRelease(pluginConfig, context) {
    // Release readiness checks
}
```

#### generateNotes(pluginConfig, context)
Generates release notes based on commit information.

```javascript
async function generateNotes(pluginConfig, context) {
    // Generate release notes
}
```

#### prepare(pluginConfig, context)
Prepares code for publishing (version updates, file creation, etc.).

```javascript
async function prepare(pluginConfig, context) {
    // Prepare for publishing
}
```

#### publish(pluginConfig, context)
Publishes release to repository or registry.

```javascript
async function publish(pluginConfig, context) {
    // Publish release
}
```

#### success(pluginConfig, context)
Called after successful release.

```javascript
async function success(pluginConfig, context) {
    // Handle successful release
}
```

#### fail(pluginConfig, context)
Called on release error.

```javascript
async function fail(pluginConfig, context) {
    // Handle error
}
```

## Context Object

The `context` parameter passed to all plugin phases contains:

- **commits** (Array) - Array of commits to analyze
- **logger** (Object) - Logger object for output
  - `logger.log(msg)` - Log message
  - `logger.error(msg)` - Error message
  - `logger.warn(msg)` - Warning message
  - `logger.success(msg)` - Success message
- **options** (Object) - semantic-release options
- **nextRelease** (Object) - Information about next release (version, channel, etc.)

## Error Handling

The plugin uses a named error system. Add new errors to `lib/definitions/errors.js`:

```javascript
export default {
    EINVALIDMYCONFIGVALUE: () => ({
        message: "Invalid `myConfigValue` option.",
        details: "The myConfigValue option cannot be empty.",
    }),
    EINVALIDSOMEOTHEROPTION: () => ({
        message: "Invalid `someOtherOption` option.",
        details: "Please check the configuration.",
    }),
};
```

## Testing

Run tests with:

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

## License

MIT
