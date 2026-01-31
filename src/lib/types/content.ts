export type Highlight = {
  title: string;
  description: string;
};

export type Stat = {
  label: string;
  value: string;
};

export type SuccessStat = {
  value: string;
  label: string;
};

export type ClientStory = {
  name: string;
  description: string;
  logo?: string;
};

export type ValueItem = {
  title: string;
  description: string;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type UseCaseItem = {
  title: string;
  description: string;
  bullets?: string[];
};

export type UseCaseGroup = {
  title: string;
  items: UseCaseItem[];
};
