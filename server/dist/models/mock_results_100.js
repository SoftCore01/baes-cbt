export const mock_results_100 = `
CREATE TABLE IF NOT EXISTS mock_results_100 (
  matric_no varchar(11) PRIMARY KEY,
  email varchar(30) UNIQUE,
  last_name varchar(20),
  department varchar(3),
  chemistry_score smallint,
  physics_score smallint,
  mathematics_score smallint,
  statistics_score smallint,
  gpa numeric(3,2)
);
`;
