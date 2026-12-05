import {browser, reDoS, extend, getOxlintConfig} from '@bhsd/code-standard';

const config = getOxlintConfig(extend(
	...reDoS,
	browser,
	{
		files: ['**/*.ts'],
		rules: {
			'@stylistic/indent': [
				2,
				2,
			],
			'@stylistic/semi': [
				2,
				'never',
			],
		},
	},
	{
		files: ['src/codejar.ts'],
		rules: {
			'arrow-body-style': 0,
			'consistent-return': 0,
			curly: 0,
			eqeqeq: 0,
			'logical-assignment-operators': 0,
			'new-cap': [
				2,
				{
					capIsNew: false,
				},
			],
			'no-bitwise': 0,
			'no-param-reassign': 0,
			'no-sequences': 0,
			'no-underscore-dangle': 0,
			'no-useless-escape': 0,
			'no-void': 0,
			'prefer-const': 0,
			'prefer-template': 0,
			'require-unicode-regexp': 0,
			'@stylistic/arrow-parens': [
				2,
				'always',
			],
			'@stylistic/indent-binary-ops': 0,
			'@stylistic/list-style': [
				2,
				{
					overrides: {
						'{}': {
							singleLine: {
								spacing: 'always',
							},
						},
					},
				},
			],
			'@stylistic/max-len': 0,
			'@stylistic/member-delimiter-style': [
				2,
				{
					multiline: {
						delimiter: 'none',
					},
				},
			],
			'@stylistic/no-extra-parens': 0,
			'@stylistic/no-extra-semi': 0,
			'@stylistic/one-var-declaration-per-line': 0,
			'@stylistic/operator-linebreak': [
				2,
				'after',
				{
					overrides: {
						'?': 'before',
						':': 'before',
					},
				},
			],
			'regexp/no-useless-escape': 0,
			'regexp/prefer-d': 0,
			'regexp/prefer-regexp-exec': 0,
			'unicorn/consistent-function-scoping': 0,
			'unicorn/no-declarations-before-early-exit': 0,
			'unicorn/no-immediate-mutation': 0,
			'unicorn/no-lonely-if': 0,
			'unicorn/no-negated-condition': 0,
			'unicorn/no-unnecessary-parameters': 0,
			'unicorn/no-unnecessary-splice': 0,
			'unicorn/prefer-at': 0,
			'unicorn/prefer-code-point': 0,
			'unicorn/prefer-combined-guards': 0,
			'unicorn/prefer-global-this': 0,
			'unicorn/prefer-keyboard-event-key': 0,
			'unicorn/prefer-simple-condition-first': 0,
			'unicorn/prefer-single-object-destructuring': 0,
			'unicorn/prefer-smaller-scope': 0,
			'unicorn/prefer-string-replace-all': 0,
			'unicorn/prefer-ternary': 0,
			'@typescript-eslint/ban-ts-comment': 0,
			'@typescript-eslint/consistent-type-definitions': 0,
			'@typescript-eslint/explicit-function-return-type': 0,
			'@typescript-eslint/no-explicit-any': 0,
			'@typescript-eslint/no-invalid-void-type': 0,
			'@typescript-eslint/no-redeclare': 0,
			'@typescript-eslint/no-shadow': [
				2,
				{
					builtinGlobals: false,
					allow: ['editor'],
				},
			],
			'@typescript-eslint/no-unnecessary-condition': 0,
			'@typescript-eslint/no-unsafe-argument': 0,
			'@typescript-eslint/no-unsafe-member-access': 0,
			'@typescript-eslint/no-unused-expressions': 0,
			'@typescript-eslint/no-unused-vars': [
				2,
				{
					argsIgnorePattern: '^_',
				},
			],
			'@typescript-eslint/only-throw-error': 0,
			'@typescript-eslint/prefer-destructuring': 0,
		},
	},
));

export default config;
