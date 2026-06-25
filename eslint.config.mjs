import path from 'path';
import { fileURLToPath } from 'url';

import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import globals from 'globals';

// eslint-disable-next-line no-underscore-dangle, @typescript-eslint/naming-convention
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
});

// Same extends as .eslintrc.json (airbnb-typescript references removed rule, so we fix it)
const compatConfigs = compat.extends(
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'airbnb',
    'airbnb-typescript',
    'prettier',
    'plugin:prettier/recommended'
);
// Replace removed @typescript-eslint/no-throw-literal with only-throw-error (typescript-eslint v8+)
const fixedCompatConfigs = compatConfigs.map((c) => {
    if (c.rules && '@typescript-eslint/no-throw-literal' in c.rules) {
        const { '@typescript-eslint/no-throw-literal': value, ...rest } =
            c.rules;
        return {
            ...c,
            rules: { ...rest, '@typescript-eslint/only-throw-error': value },
        };
    }
    return c;
});

const eslintConfig = [
    ...fixedCompatConfigs,
    // Global ignores (same as ignorePatterns)
    {
        ignores: [
            '.next',
            'dist',
            'node_modules',
            'next-env.d.ts',
            'postcss.config.mjs',
            'postcss.config.cjs',
            'eslint.config.mjs',
            'next.config.ts',
            'components.json',
            'tsconfig.json',
            'src/components/ui',
            'src/generated/*',
        ],
    },
    // Settings, env (globals), parser, parserOptions, rules
    {
        settings: {
            react: {
                version: 'detect',
            },
        },
        languageOptions: {
            globals: {
                ...globals.es2021,
                ...globals.node,
            },
            parserOptions: {
                project: './tsconfig.json',
            },
        },
        rules: {
            'no-param-reassign': ['error', { props: false }],
            '@typescript-eslint/no-unused-vars': 'error',
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/lines-between-class-members': 'off',
            'max-lines-per-function': [
                'error',
                { max: 400, skipBlankLines: true, skipComments: true },
            ],
            'max-lines': [
                'error',
                { max: 400, skipBlankLines: true, skipComments: true },
            ],
            'no-console': 'error',
            'react/function-component-definition': [
                'error',
                {
                    namedComponents: ['function-declaration', 'arrow-function'],
                },
            ],
            'react/jsx-props-no-spreading': 'off',
            '@typescript-eslint/no-empty-function': 'off',
            'dot-notation': 'error',
            'no-else-return': 'error',
            'no-floating-decimal': 'error',
            'no-sequences': 'error',
            'array-bracket-spacing': 'error',
            'computed-property-spacing': ['error', 'never'],
            curly: 'error',
            'no-lonely-if': 'error',
            'no-unneeded-ternary': 'error',
            'one-var-declaration-per-line': 'error',
            quotes: [
                'error',
                'single',
                {
                    allowTemplateLiterals: false,
                    avoidEscape: true,
                },
            ],
            'prettier/prettier': [
                'error',
                {
                    endOfLine: 'auto',
                },
            ],
            'array-callback-return': 'off',
            'prefer-const': 'error',
            'import/prefer-default-export': 'off',
            'sort-imports': [
                'error',
                {
                    ignoreCase: true,
                    ignoreDeclarationSort: true,
                    ignoreMemberSort: false,
                    memberSyntaxSortOrder: [
                        'none',
                        'all',
                        'multiple',
                        'single',
                    ],
                    allowSeparatedGroups: true,
                },
            ],
            'import/order': [
                'error',
                {
                    groups: [
                        'builtin',
                        'external',
                        'internal',
                        'parent',
                        'sibling',
                        'index',
                        'object',
                        'type',
                    ],
                    pathGroups: [
                        {
                            pattern: 'next/**',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: 'react',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: 'react-*',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: '@/components/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/contexts/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/lib/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/providers/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/pages/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/routes/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/hooks/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/constants/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/types/**',
                            group: 'internal',
                            position: 'before',
                        },
                        {
                            pattern: '@/**',
                            group: 'internal',
                            position: 'after',
                        },
                    ],
                    pathGroupsExcludedImportTypes: ['react'],
                    alphabetize: { order: 'asc', caseInsensitive: true },
                    'newlines-between': 'always',
                    warnOnUnassignedImports: true,
                },
            ],
            'no-unused-expressions': 'off',
            'no-prototype-builtins': 'off',
            'import/no-extraneous-dependencies': [
                'off',
                {
                    devDependencies: false,
                    optionalDependencies: false,
                    peerDependencies: false,
                },
            ],
            'import/extensions': [
                'off',
                'always',
                {
                    ignorePackages: true,
                },
            ],
            'react/jsx-uses-react': 'off',
            'react/react-in-jsx-scope': 'off',
            'jsx-a11y/href-no-hash': [0],
            'react/display-name': 0,
            'react/no-deprecated': 'error',
            'react/no-unsafe': [
                'error',
                {
                    checkAliases: true,
                },
            ],
            'react/jsx-sort-props': [
                'error',
                {
                    ignoreCase: true,
                },
            ],
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 0,
        },
    },
    // Override for config files (same as .eslintrc overrides)
    {
        files: ['.eslintrc.{js,cjs,json}'],
        languageOptions: {
            globals: {
                ...globals.node,
            },
            parserOptions: {
                sourceType: 'script',
            },
        },
    },
];

export default eslintConfig;
