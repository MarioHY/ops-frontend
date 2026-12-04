/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
    printWidth: 120, // 一行最多120字符
    tabWidth: 4, // 使用4个空格缩进
    useTabs: false, // 不使用tab缩进，而使用空格
    semi: true, // 行尾需要有分号
    singleQuote: true, // 使用单引号代替双引号
    quoteProps: 'as-needed', // 对象的key仅在必要时用引号
    jsxSingleQuote: false, // jsx不使用单引号，而使用双引号
    trailingComma: 'all', // 末尾使用逗号
    bracketSpacing: true, // 大括号内的首尾需要空格 { foo: bar }
    jsxBracketSameLine: false, // jsx标签的反尖括号需要换行
    arrowParens: 'always', // 箭头函数，只有一个参数的时候，也需要括号
    rangeStart: 0, // 每个文件格式化的范围是文件的全部内容
    rangeEnd: Infinity,
    requirePragma: false, // 不需要写文件开头的@prettier
    insertPragma: false, // 不需要自动在文件开头插入@prettier
    proseWrap: 'never', // 使用默认的折行标准
    htmlWhitespaceSensitivity: 'ignore', // 根据显示样式决定html要不要折行
    endOfLine: 'auto', // 换行符使用lf
};

export default config;
