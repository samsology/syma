export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  sections: { heading: string; paragraphs: string[] }[];
  nextProgramme: string;
};

// Examples use fictional data. Programme links resolve against published records.
export const blogArticles: BlogArticle[] = [
  {
    slug: 'what-is-data-analytics-nigeria',
    title: 'What Is Data Analytics and Why Learn It in Nigeria?',
    description: 'See how a simple business question becomes an analysis, with a practical example for Nigerian graduates.',
    category: 'Data Analytics', publishedAt: '2026-12-29', updatedAt: '2026-12-29', nextProgramme: 'Data Analytics',
    sections: [
      { heading: 'Start with a question', paragraphs: ['Data analytics is the process of examining data to answer a question. A small retailer might ask which products sell most on weekends. The answer helps the team plan stock and staffing.', 'Write down the decision first. Then identify the fields needed, such as sale date, product and quantity. A clear question keeps the work focused.'] },
      { heading: 'Try a small analysis', paragraphs: ['Imagine a fictional shop sells 12 notebooks on Friday and 18 on Saturday. Add a weekday column in a spreadsheet, group quantities by day and make a bar chart. Check that the total matches the source rows.', 'Two days of sales cannot establish a lasting pattern. Gather several weeks and check for missing dates before recommending a change.'] },
      { heading: 'Build the habit', paragraphs: ['Practise explaining a chart in one sentence and naming a limitation. A structured analytics programme can help you develop this habit through exercises and projects.'] },
    ],
  },
  {
    slug: 'become-data-analyst-nigeria', title: 'How to Start Becoming a Data Analyst in Nigeria',
    description: 'A practical learning plan covering spreadsheets, SQL, visualisation and a first portfolio project.',
    category: 'Career Preparation', publishedAt: '2026-12-29', updatedAt: '2026-12-29', nextProgramme: 'Data Analytics',
    sections: [
      { heading: 'Learn the foundations', paragraphs: ['Begin with rows, columns, data types and basic statistics. Use a spreadsheet to sort a small table, identify missing values and calculate totals. Explain each calculation in your own words.', 'Next, learn SQL filtering, grouping and joins. A useful exercise is combining a fictional orders table with a customer table, then summarising orders by month.'] },
      { heading: 'Make a decision-ready chart', paragraphs: ['Choose a question and build a chart in Power BI or a spreadsheet. Label units and dates, and make sure a reader can understand the result without opening the source file.', 'Keep notes on cleaning decisions. If you exclude cancelled orders, say so beside the chart.'] },
      { heading: 'Present a project', paragraphs: ['Write a short case study with your question, data source, steps, findings and limitations. Use public or fictional data and include a reproducible workbook or query file. Review job descriptions to identify skills to practise next.'] },
    ],
  },
  {
    slug: 'excel-sql-power-bi-first', title: 'Excel vs SQL vs Power BI: What Should Beginners Learn First?',
    description: 'Compare three complementary tools and follow a beginner-friendly sequence using one dataset.',
    category: 'Tools', publishedAt: '2026-12-29', updatedAt: '2026-12-29', nextProgramme: 'Data Analytics',
    sections: [
      { heading: 'Excel for exploration', paragraphs: ['Excel is useful for quickly inspecting a small table. Use filters to find blanks, formulas to calculate a field and a pivot table to summarise categories. Save the original data separately.'] },
      { heading: 'SQL for repeatable queries', paragraphs: ['SQL retrieves and aggregates records in a database. For a fictional sales table, group by month and sum the amount. Compare the result with a spreadsheet total to check your query.'] },
      { heading: 'Power BI for reporting', paragraphs: ['Power BI can combine data and present interactive reports. Build a monthly trend chart and a category filter, then verify that filtering preserves the expected totals.', 'Start with the tool that matches your immediate task. For many beginners, spreadsheet exploration followed by SQL and reporting makes the relationships easier to understand.'] },
    ],
  },
  {
    slug: 'learn-analytics-without-computer-science-degree', title: 'How to Learn Data Analytics Without a Computer Science Degree',
    description: 'Build an achievable study plan around data literacy, practice and clear explanations.',
    category: 'Data Literacy', publishedAt: '2026-12-29', updatedAt: '2026-12-29', nextProgramme: 'Data Literacy',
    sections: [
      { heading: 'Use what you already know', paragraphs: ['Experience in teaching, operations or public health can help you ask useful questions. Start with a familiar process and identify what a table would need to measure it.'] },
      { heading: 'Practise in small steps', paragraphs: ['Choose a fictional attendance table. Count records by week, check for duplicate entries and draw a chart. Distinguish the number of attendees from the number of visits. That distinction changes the answer.', 'Repeat the exercise with a new table and write down the steps. Ask someone to follow your notes and identify any missing explanation.'] },
      { heading: 'Plan your next step', paragraphs: ['Set aside regular practice time and track the questions you can now answer. Review programme entry requirements before enrolling, especially when moving into programming or statistics.'] },
    ],
  },
  {
    slug: 'ten-practical-excel-skills', title: '10 Practical Excel Skills Every Graduate Can Practise',
    description: 'A hands-on checklist for cleaning, summarising and presenting a small spreadsheet.',
    category: 'Excel', publishedAt: '2026-12-29', updatedAt: '2026-12-29', nextProgramme: 'Data Literacy',
    sections: [
      { heading: 'Prepare your table', paragraphs: ['1. Use a single header row. 2. Format dates consistently. 3. Filter blanks to inspect missing values. 4. Find duplicate identifiers before removing any rows. 5. Use an Excel table so new rows are included in calculations.', 'Try these on a fictional expense list. Keep an untouched copy and record why you changed any values.'] },
      { heading: 'Summarise and check', paragraphs: ['6. Use SUM to total amounts. 7. Use COUNTIF to count a category. 8. Use a pivot table to compare categories. Check the pivot total against the original amount column.'] },
      { heading: 'Communicate the result', paragraphs: ['9. Create a labelled bar chart. 10. Use conditional formatting to highlight values that need review. Explain what the colours mean and check whether unusual values are errors or valid observations.'] },
    ],
  },
];
