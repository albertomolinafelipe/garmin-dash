/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  bigint: { input: unknown; output: unknown; }
  bytea: { input: unknown; output: unknown; }
  citext: { input: unknown; output: unknown; }
  date: { input: unknown; output: unknown; }
  float8: { input: unknown; output: unknown; }
  geography: { input: unknown; output: unknown; }
  geometry: { input: unknown; output: unknown; }
  jsonb: { input: unknown; output: unknown; }
  numeric: { input: unknown; output: unknown; }
  smallint: { input: unknown; output: unknown; }
  timestamptz: { input: unknown; output: unknown; }
  uuid: { input: unknown; output: unknown; }
};

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export type Boolean_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Boolean']['input']>;
  _gt?: InputMaybe<Scalars['Boolean']['input']>;
  _gte?: InputMaybe<Scalars['Boolean']['input']>;
  _in?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Boolean']['input']>;
  _lte?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<Scalars['Boolean']['input']>;
  _nin?: InputMaybe<Array<Scalars['Boolean']['input']>>;
};

/** Boolean expression to compare columns of type "Float". All fields are combined with logical 'AND'. */
export type Float_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Float']['input']>;
  _gt?: InputMaybe<Scalars['Float']['input']>;
  _gte?: InputMaybe<Scalars['Float']['input']>;
  _in?: InputMaybe<Array<Scalars['Float']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Float']['input']>;
  _lte?: InputMaybe<Scalars['Float']['input']>;
  _neq?: InputMaybe<Scalars['Float']['input']>;
  _nin?: InputMaybe<Array<Scalars['Float']['input']>>;
};

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type Int_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _in?: InputMaybe<Array<Scalars['Int']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
  _neq?: InputMaybe<Scalars['Int']['input']>;
  _nin?: InputMaybe<Array<Scalars['Int']['input']>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Array_Comparison_Exp = {
  /** is the array contained in the given array value */
  _contained_in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the array contain the given value */
  _contains?: InputMaybe<Array<Scalars['String']['input']>>;
  _eq?: InputMaybe<Array<Scalars['String']['input']>>;
  _gt?: InputMaybe<Array<Scalars['String']['input']>>;
  _gte?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Array<Scalars['String']['input']>>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Array<Scalars['String']['input']>>;
  _lte?: InputMaybe<Array<Scalars['String']['input']>>;
  _neq?: InputMaybe<Array<Scalars['String']['input']>>;
  _nin?: InputMaybe<Array<Array<Scalars['String']['input']>>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _gt?: InputMaybe<Scalars['String']['input']>;
  _gte?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<Scalars['String']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the column match the given pattern */
  _like?: InputMaybe<Scalars['String']['input']>;
  _lt?: InputMaybe<Scalars['String']['input']>;
  _lte?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "activities" */
export type Activities = {
  __typename?: 'activities';
  /** An array relationship */
  activity_streams: Array<Activity_Streams>;
  /** An aggregate relationship */
  activity_streams_aggregate: Activity_Streams_Aggregate;
  activity_type?: Maybe<Scalars['String']['output']>;
  avg_hr?: Maybe<Scalars['Int']['output']>;
  avg_power_w?: Maybe<Scalars['float8']['output']>;
  avg_speed_mps?: Maybe<Scalars['float8']['output']>;
  caffeine?: Maybe<Scalars['String']['output']>;
  calories?: Maybe<Scalars['Int']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  duration_s?: Maybe<Scalars['float8']['output']>;
  effort?: Maybe<Scalars['Int']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  feeling?: Maybe<Scalars['Int']['output']>;
  focus?: Maybe<Scalars['String']['output']>;
  food_after?: Maybe<Array<Scalars['String']['output']>>;
  food_during?: Maybe<Array<Scalars['String']['output']>>;
  /** An object relationship */
  gap?: Maybe<Activity_Gap>;
  garmin_activity_id: Scalars['bigint']['output'];
  hard_tries?: Maybe<Scalars['Int']['output']>;
  id: Scalars['bigint']['output'];
  max_hr?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  samples_synced_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An array relationship */
  segment_efforts: Array<Segment_Efforts>;
  /** An aggregate relationship */
  segment_efforts_aggregate: Segment_Efforts_Aggregate;
  /** An object relationship */
  shoe?: Maybe<Shoes>;
  shoe_id?: Maybe<Scalars['bigint']['output']>;
  start_lat?: Maybe<Scalars['float8']['output']>;
  start_lng?: Maybe<Scalars['float8']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  strength_exercises?: Maybe<Scalars['jsonb']['output']>;
  subtype?: Maybe<Scalars['String']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  weather?: Maybe<Scalars['String']['output']>;
};


/** columns and relationships of "activities" */
export type ActivitiesActivity_StreamsArgs = {
  distinct_on?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Streams_Order_By>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


/** columns and relationships of "activities" */
export type ActivitiesActivity_Streams_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Streams_Order_By>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


/** columns and relationships of "activities" */
export type ActivitiesSegment_EffortsArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


/** columns and relationships of "activities" */
export type ActivitiesSegment_Efforts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


/** columns and relationships of "activities" */
export type ActivitiesStrength_ExercisesArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "activities" */
export type Activities_Aggregate = {
  __typename?: 'activities_aggregate';
  aggregate?: Maybe<Activities_Aggregate_Fields>;
  nodes: Array<Activities>;
};

export type Activities_Aggregate_Bool_Exp = {
  avg?: InputMaybe<Activities_Aggregate_Bool_Exp_Avg>;
  corr?: InputMaybe<Activities_Aggregate_Bool_Exp_Corr>;
  count?: InputMaybe<Activities_Aggregate_Bool_Exp_Count>;
  covar_samp?: InputMaybe<Activities_Aggregate_Bool_Exp_Covar_Samp>;
  max?: InputMaybe<Activities_Aggregate_Bool_Exp_Max>;
  min?: InputMaybe<Activities_Aggregate_Bool_Exp_Min>;
  stddev_samp?: InputMaybe<Activities_Aggregate_Bool_Exp_Stddev_Samp>;
  sum?: InputMaybe<Activities_Aggregate_Bool_Exp_Sum>;
  var_samp?: InputMaybe<Activities_Aggregate_Bool_Exp_Var_Samp>;
};

export type Activities_Aggregate_Bool_Exp_Avg = {
  arguments: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Avg_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Corr = {
  arguments: Activities_Aggregate_Bool_Exp_Corr_Arguments;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Corr_Arguments = {
  X: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Corr_Arguments_Columns;
  Y: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Corr_Arguments_Columns;
};

export type Activities_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Activities_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Covar_Samp = {
  arguments: Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments = {
  X: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
  Y: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
};

export type Activities_Aggregate_Bool_Exp_Max = {
  arguments: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Max_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Min = {
  arguments: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Min_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Stddev_Samp = {
  arguments: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Sum = {
  arguments: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Sum_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Activities_Aggregate_Bool_Exp_Var_Samp = {
  arguments: Activities_Select_Column_Activities_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activities_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

/** aggregate fields of "activities" */
export type Activities_Aggregate_Fields = {
  __typename?: 'activities_aggregate_fields';
  avg?: Maybe<Activities_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Activities_Max_Fields>;
  min?: Maybe<Activities_Min_Fields>;
  stddev?: Maybe<Activities_Stddev_Fields>;
  stddev_pop?: Maybe<Activities_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Activities_Stddev_Samp_Fields>;
  sum?: Maybe<Activities_Sum_Fields>;
  var_pop?: Maybe<Activities_Var_Pop_Fields>;
  var_samp?: Maybe<Activities_Var_Samp_Fields>;
  variance?: Maybe<Activities_Variance_Fields>;
};


/** aggregate fields of "activities" */
export type Activities_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Activities_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "activities" */
export type Activities_Aggregate_Order_By = {
  avg?: InputMaybe<Activities_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Activities_Max_Order_By>;
  min?: InputMaybe<Activities_Min_Order_By>;
  stddev?: InputMaybe<Activities_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Activities_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Activities_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Activities_Sum_Order_By>;
  var_pop?: InputMaybe<Activities_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Activities_Var_Samp_Order_By>;
  variance?: InputMaybe<Activities_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Activities_Append_Input = {
  strength_exercises?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "activities" */
export type Activities_Arr_Rel_Insert_Input = {
  data: Array<Activities_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Activities_On_Conflict>;
};

/** aggregate avg on columns */
export type Activities_Avg_Fields = {
  __typename?: 'activities_avg_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "activities" */
export type Activities_Avg_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "activities". All fields are combined with a logical 'AND'. */
export type Activities_Bool_Exp = {
  _and?: InputMaybe<Array<Activities_Bool_Exp>>;
  _not?: InputMaybe<Activities_Bool_Exp>;
  _or?: InputMaybe<Array<Activities_Bool_Exp>>;
  activity_streams?: InputMaybe<Activity_Streams_Bool_Exp>;
  activity_streams_aggregate?: InputMaybe<Activity_Streams_Aggregate_Bool_Exp>;
  activity_type?: InputMaybe<String_Comparison_Exp>;
  avg_hr?: InputMaybe<Int_Comparison_Exp>;
  avg_power_w?: InputMaybe<Float8_Comparison_Exp>;
  avg_speed_mps?: InputMaybe<Float8_Comparison_Exp>;
  caffeine?: InputMaybe<String_Comparison_Exp>;
  calories?: InputMaybe<Int_Comparison_Exp>;
  distance_m?: InputMaybe<Float8_Comparison_Exp>;
  duration_s?: InputMaybe<Float8_Comparison_Exp>;
  effort?: InputMaybe<Int_Comparison_Exp>;
  elevation_gain_m?: InputMaybe<Float8_Comparison_Exp>;
  feeling?: InputMaybe<Int_Comparison_Exp>;
  focus?: InputMaybe<String_Comparison_Exp>;
  food_after?: InputMaybe<String_Array_Comparison_Exp>;
  food_during?: InputMaybe<String_Array_Comparison_Exp>;
  gap?: InputMaybe<Activity_Gap_Bool_Exp>;
  garmin_activity_id?: InputMaybe<Bigint_Comparison_Exp>;
  hard_tries?: InputMaybe<Int_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  max_hr?: InputMaybe<Int_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  notes?: InputMaybe<String_Comparison_Exp>;
  samples_synced_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  segment_efforts?: InputMaybe<Segment_Efforts_Bool_Exp>;
  segment_efforts_aggregate?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp>;
  shoe?: InputMaybe<Shoes_Bool_Exp>;
  shoe_id?: InputMaybe<Bigint_Comparison_Exp>;
  start_lat?: InputMaybe<Float8_Comparison_Exp>;
  start_lng?: InputMaybe<Float8_Comparison_Exp>;
  start_time?: InputMaybe<Timestamptz_Comparison_Exp>;
  strength_exercises?: InputMaybe<Jsonb_Comparison_Exp>;
  subtype?: InputMaybe<String_Comparison_Exp>;
  synced_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  weather?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "activities" */
export enum Activities_Constraint {
  /** unique or primary key constraint on columns "garmin_activity_id" */
  ActivitiesGarminActivityIdKey = 'activities_garmin_activity_id_key',
  /** unique or primary key constraint on columns "id" */
  ActivitiesPkey = 'activities_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Activities_Delete_At_Path_Input = {
  strength_exercises?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Activities_Delete_Elem_Input = {
  strength_exercises?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Activities_Delete_Key_Input = {
  strength_exercises?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "activities" */
export type Activities_Inc_Input = {
  avg_hr?: InputMaybe<Scalars['Int']['input']>;
  avg_power_w?: InputMaybe<Scalars['float8']['input']>;
  avg_speed_mps?: InputMaybe<Scalars['float8']['input']>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  duration_s?: InputMaybe<Scalars['float8']['input']>;
  effort?: InputMaybe<Scalars['Int']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  feeling?: InputMaybe<Scalars['Int']['input']>;
  garmin_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  hard_tries?: InputMaybe<Scalars['Int']['input']>;
  max_hr?: InputMaybe<Scalars['Int']['input']>;
  shoe_id?: InputMaybe<Scalars['bigint']['input']>;
  start_lat?: InputMaybe<Scalars['float8']['input']>;
  start_lng?: InputMaybe<Scalars['float8']['input']>;
};

/** input type for inserting data into table "activities" */
export type Activities_Insert_Input = {
  activity_streams?: InputMaybe<Activity_Streams_Arr_Rel_Insert_Input>;
  activity_type?: InputMaybe<Scalars['String']['input']>;
  avg_hr?: InputMaybe<Scalars['Int']['input']>;
  avg_power_w?: InputMaybe<Scalars['float8']['input']>;
  avg_speed_mps?: InputMaybe<Scalars['float8']['input']>;
  caffeine?: InputMaybe<Scalars['String']['input']>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  duration_s?: InputMaybe<Scalars['float8']['input']>;
  effort?: InputMaybe<Scalars['Int']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  feeling?: InputMaybe<Scalars['Int']['input']>;
  focus?: InputMaybe<Scalars['String']['input']>;
  food_after?: InputMaybe<Array<Scalars['String']['input']>>;
  food_during?: InputMaybe<Array<Scalars['String']['input']>>;
  gap?: InputMaybe<Activity_Gap_Obj_Rel_Insert_Input>;
  garmin_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  hard_tries?: InputMaybe<Scalars['Int']['input']>;
  max_hr?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  samples_synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  segment_efforts?: InputMaybe<Segment_Efforts_Arr_Rel_Insert_Input>;
  shoe?: InputMaybe<Shoes_Obj_Rel_Insert_Input>;
  shoe_id?: InputMaybe<Scalars['bigint']['input']>;
  start_lat?: InputMaybe<Scalars['float8']['input']>;
  start_lng?: InputMaybe<Scalars['float8']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  strength_exercises?: InputMaybe<Scalars['jsonb']['input']>;
  subtype?: InputMaybe<Scalars['String']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weather?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Activities_Max_Fields = {
  __typename?: 'activities_max_fields';
  activity_type?: Maybe<Scalars['String']['output']>;
  avg_hr?: Maybe<Scalars['Int']['output']>;
  avg_power_w?: Maybe<Scalars['float8']['output']>;
  avg_speed_mps?: Maybe<Scalars['float8']['output']>;
  caffeine?: Maybe<Scalars['String']['output']>;
  calories?: Maybe<Scalars['Int']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  duration_s?: Maybe<Scalars['float8']['output']>;
  effort?: Maybe<Scalars['Int']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  feeling?: Maybe<Scalars['Int']['output']>;
  focus?: Maybe<Scalars['String']['output']>;
  food_after?: Maybe<Array<Scalars['String']['output']>>;
  food_during?: Maybe<Array<Scalars['String']['output']>>;
  garmin_activity_id?: Maybe<Scalars['bigint']['output']>;
  hard_tries?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  max_hr?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  samples_synced_at?: Maybe<Scalars['timestamptz']['output']>;
  shoe_id?: Maybe<Scalars['bigint']['output']>;
  start_lat?: Maybe<Scalars['float8']['output']>;
  start_lng?: Maybe<Scalars['float8']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  subtype?: Maybe<Scalars['String']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  weather?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "activities" */
export type Activities_Max_Order_By = {
  activity_type?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  caffeine?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  focus?: InputMaybe<Order_By>;
  food_after?: InputMaybe<Order_By>;
  food_during?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  notes?: InputMaybe<Order_By>;
  samples_synced_at?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
  start_time?: InputMaybe<Order_By>;
  subtype?: InputMaybe<Order_By>;
  synced_at?: InputMaybe<Order_By>;
  weather?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Activities_Min_Fields = {
  __typename?: 'activities_min_fields';
  activity_type?: Maybe<Scalars['String']['output']>;
  avg_hr?: Maybe<Scalars['Int']['output']>;
  avg_power_w?: Maybe<Scalars['float8']['output']>;
  avg_speed_mps?: Maybe<Scalars['float8']['output']>;
  caffeine?: Maybe<Scalars['String']['output']>;
  calories?: Maybe<Scalars['Int']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  duration_s?: Maybe<Scalars['float8']['output']>;
  effort?: Maybe<Scalars['Int']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  feeling?: Maybe<Scalars['Int']['output']>;
  focus?: Maybe<Scalars['String']['output']>;
  food_after?: Maybe<Array<Scalars['String']['output']>>;
  food_during?: Maybe<Array<Scalars['String']['output']>>;
  garmin_activity_id?: Maybe<Scalars['bigint']['output']>;
  hard_tries?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  max_hr?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  samples_synced_at?: Maybe<Scalars['timestamptz']['output']>;
  shoe_id?: Maybe<Scalars['bigint']['output']>;
  start_lat?: Maybe<Scalars['float8']['output']>;
  start_lng?: Maybe<Scalars['float8']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  subtype?: Maybe<Scalars['String']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  weather?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "activities" */
export type Activities_Min_Order_By = {
  activity_type?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  caffeine?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  focus?: InputMaybe<Order_By>;
  food_after?: InputMaybe<Order_By>;
  food_during?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  notes?: InputMaybe<Order_By>;
  samples_synced_at?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
  start_time?: InputMaybe<Order_By>;
  subtype?: InputMaybe<Order_By>;
  synced_at?: InputMaybe<Order_By>;
  weather?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "activities" */
export type Activities_Mutation_Response = {
  __typename?: 'activities_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Activities>;
};

/** input type for inserting object relation for remote table "activities" */
export type Activities_Obj_Rel_Insert_Input = {
  data: Activities_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Activities_On_Conflict>;
};

/** on_conflict condition type for table "activities" */
export type Activities_On_Conflict = {
  constraint: Activities_Constraint;
  update_columns?: Array<Activities_Update_Column>;
  where?: InputMaybe<Activities_Bool_Exp>;
};

/** Ordering options when selecting data from "activities". */
export type Activities_Order_By = {
  activity_streams_aggregate?: InputMaybe<Activity_Streams_Aggregate_Order_By>;
  activity_type?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  caffeine?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  focus?: InputMaybe<Order_By>;
  food_after?: InputMaybe<Order_By>;
  food_during?: InputMaybe<Order_By>;
  gap?: InputMaybe<Activity_Gap_Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  notes?: InputMaybe<Order_By>;
  samples_synced_at?: InputMaybe<Order_By>;
  segment_efforts_aggregate?: InputMaybe<Segment_Efforts_Aggregate_Order_By>;
  shoe?: InputMaybe<Shoes_Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
  start_time?: InputMaybe<Order_By>;
  strength_exercises?: InputMaybe<Order_By>;
  subtype?: InputMaybe<Order_By>;
  synced_at?: InputMaybe<Order_By>;
  weather?: InputMaybe<Order_By>;
};

/** primary key columns input for table: activities */
export type Activities_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Activities_Prepend_Input = {
  strength_exercises?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "activities" */
export enum Activities_Select_Column {
  /** column name */
  ActivityType = 'activity_type',
  /** column name */
  AvgHr = 'avg_hr',
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  Caffeine = 'caffeine',
  /** column name */
  Calories = 'calories',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  Effort = 'effort',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  Feeling = 'feeling',
  /** column name */
  Focus = 'focus',
  /** column name */
  FoodAfter = 'food_after',
  /** column name */
  FoodDuring = 'food_during',
  /** column name */
  GarminActivityId = 'garmin_activity_id',
  /** column name */
  HardTries = 'hard_tries',
  /** column name */
  Id = 'id',
  /** column name */
  MaxHr = 'max_hr',
  /** column name */
  Name = 'name',
  /** column name */
  Notes = 'notes',
  /** column name */
  SamplesSyncedAt = 'samples_synced_at',
  /** column name */
  ShoeId = 'shoe_id',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng',
  /** column name */
  StartTime = 'start_time',
  /** column name */
  StrengthExercises = 'strength_exercises',
  /** column name */
  Subtype = 'subtype',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  Weather = 'weather'
}

/** select "activities_aggregate_bool_exp_avg_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Avg_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_corr_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Corr_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_covar_samp_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_max_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Max_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_min_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Min_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_stddev_samp_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_sum_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Sum_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** select "activities_aggregate_bool_exp_var_samp_arguments_columns" columns of table "activities" */
export enum Activities_Select_Column_Activities_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns {
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng'
}

/** input type for updating data in table "activities" */
export type Activities_Set_Input = {
  activity_type?: InputMaybe<Scalars['String']['input']>;
  avg_hr?: InputMaybe<Scalars['Int']['input']>;
  avg_power_w?: InputMaybe<Scalars['float8']['input']>;
  avg_speed_mps?: InputMaybe<Scalars['float8']['input']>;
  caffeine?: InputMaybe<Scalars['String']['input']>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  duration_s?: InputMaybe<Scalars['float8']['input']>;
  effort?: InputMaybe<Scalars['Int']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  feeling?: InputMaybe<Scalars['Int']['input']>;
  focus?: InputMaybe<Scalars['String']['input']>;
  food_after?: InputMaybe<Array<Scalars['String']['input']>>;
  food_during?: InputMaybe<Array<Scalars['String']['input']>>;
  garmin_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  hard_tries?: InputMaybe<Scalars['Int']['input']>;
  max_hr?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  samples_synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  shoe_id?: InputMaybe<Scalars['bigint']['input']>;
  start_lat?: InputMaybe<Scalars['float8']['input']>;
  start_lng?: InputMaybe<Scalars['float8']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  strength_exercises?: InputMaybe<Scalars['jsonb']['input']>;
  subtype?: InputMaybe<Scalars['String']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weather?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Activities_Stddev_Fields = {
  __typename?: 'activities_stddev_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "activities" */
export type Activities_Stddev_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Activities_Stddev_Pop_Fields = {
  __typename?: 'activities_stddev_pop_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "activities" */
export type Activities_Stddev_Pop_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Activities_Stddev_Samp_Fields = {
  __typename?: 'activities_stddev_samp_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "activities" */
export type Activities_Stddev_Samp_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "activities" */
export type Activities_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Activities_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Activities_Stream_Cursor_Value_Input = {
  activity_type?: InputMaybe<Scalars['String']['input']>;
  avg_hr?: InputMaybe<Scalars['Int']['input']>;
  avg_power_w?: InputMaybe<Scalars['float8']['input']>;
  avg_speed_mps?: InputMaybe<Scalars['float8']['input']>;
  caffeine?: InputMaybe<Scalars['String']['input']>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  duration_s?: InputMaybe<Scalars['float8']['input']>;
  effort?: InputMaybe<Scalars['Int']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  feeling?: InputMaybe<Scalars['Int']['input']>;
  focus?: InputMaybe<Scalars['String']['input']>;
  food_after?: InputMaybe<Array<Scalars['String']['input']>>;
  food_during?: InputMaybe<Array<Scalars['String']['input']>>;
  garmin_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  hard_tries?: InputMaybe<Scalars['Int']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  max_hr?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  samples_synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  shoe_id?: InputMaybe<Scalars['bigint']['input']>;
  start_lat?: InputMaybe<Scalars['float8']['input']>;
  start_lng?: InputMaybe<Scalars['float8']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  strength_exercises?: InputMaybe<Scalars['jsonb']['input']>;
  subtype?: InputMaybe<Scalars['String']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weather?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Activities_Sum_Fields = {
  __typename?: 'activities_sum_fields';
  avg_hr?: Maybe<Scalars['Int']['output']>;
  avg_power_w?: Maybe<Scalars['float8']['output']>;
  avg_speed_mps?: Maybe<Scalars['float8']['output']>;
  calories?: Maybe<Scalars['Int']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  duration_s?: Maybe<Scalars['float8']['output']>;
  effort?: Maybe<Scalars['Int']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  feeling?: Maybe<Scalars['Int']['output']>;
  garmin_activity_id?: Maybe<Scalars['bigint']['output']>;
  hard_tries?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  max_hr?: Maybe<Scalars['Int']['output']>;
  shoe_id?: Maybe<Scalars['bigint']['output']>;
  start_lat?: Maybe<Scalars['float8']['output']>;
  start_lng?: Maybe<Scalars['float8']['output']>;
};

/** order by sum() on columns of table "activities" */
export type Activities_Sum_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** update columns of table "activities" */
export enum Activities_Update_Column {
  /** column name */
  ActivityType = 'activity_type',
  /** column name */
  AvgHr = 'avg_hr',
  /** column name */
  AvgPowerW = 'avg_power_w',
  /** column name */
  AvgSpeedMps = 'avg_speed_mps',
  /** column name */
  Caffeine = 'caffeine',
  /** column name */
  Calories = 'calories',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  DurationS = 'duration_s',
  /** column name */
  Effort = 'effort',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  Feeling = 'feeling',
  /** column name */
  Focus = 'focus',
  /** column name */
  FoodAfter = 'food_after',
  /** column name */
  FoodDuring = 'food_during',
  /** column name */
  GarminActivityId = 'garmin_activity_id',
  /** column name */
  HardTries = 'hard_tries',
  /** column name */
  MaxHr = 'max_hr',
  /** column name */
  Name = 'name',
  /** column name */
  Notes = 'notes',
  /** column name */
  SamplesSyncedAt = 'samples_synced_at',
  /** column name */
  ShoeId = 'shoe_id',
  /** column name */
  StartLat = 'start_lat',
  /** column name */
  StartLng = 'start_lng',
  /** column name */
  StartTime = 'start_time',
  /** column name */
  StrengthExercises = 'strength_exercises',
  /** column name */
  Subtype = 'subtype',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  Weather = 'weather'
}

export type Activities_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Activities_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Activities_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Activities_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Activities_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Activities_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Activities_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Activities_Set_Input>;
  /** filter the rows which have to be updated */
  where: Activities_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Activities_Var_Pop_Fields = {
  __typename?: 'activities_var_pop_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "activities" */
export type Activities_Var_Pop_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Activities_Var_Samp_Fields = {
  __typename?: 'activities_var_samp_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "activities" */
export type Activities_Var_Samp_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Activities_Variance_Fields = {
  __typename?: 'activities_variance_fields';
  avg_hr?: Maybe<Scalars['Float']['output']>;
  avg_power_w?: Maybe<Scalars['Float']['output']>;
  avg_speed_mps?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  duration_s?: Maybe<Scalars['Float']['output']>;
  effort?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  feeling?: Maybe<Scalars['Float']['output']>;
  garmin_activity_id?: Maybe<Scalars['Float']['output']>;
  hard_tries?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  shoe_id?: Maybe<Scalars['Float']['output']>;
  start_lat?: Maybe<Scalars['Float']['output']>;
  start_lng?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "activities" */
export type Activities_Variance_Order_By = {
  avg_hr?: InputMaybe<Order_By>;
  avg_power_w?: InputMaybe<Order_By>;
  avg_speed_mps?: InputMaybe<Order_By>;
  calories?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  duration_s?: InputMaybe<Order_By>;
  effort?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  feeling?: InputMaybe<Order_By>;
  garmin_activity_id?: InputMaybe<Order_By>;
  hard_tries?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  shoe_id?: InputMaybe<Order_By>;
  start_lat?: InputMaybe<Order_By>;
  start_lng?: InputMaybe<Order_By>;
};

/** columns and relationships of "activity_gap" */
export type Activity_Gap = {
  __typename?: 'activity_gap';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** aggregated selection of "activity_gap" */
export type Activity_Gap_Aggregate = {
  __typename?: 'activity_gap_aggregate';
  aggregate?: Maybe<Activity_Gap_Aggregate_Fields>;
  nodes: Array<Activity_Gap>;
};

/** aggregate fields of "activity_gap" */
export type Activity_Gap_Aggregate_Fields = {
  __typename?: 'activity_gap_aggregate_fields';
  avg?: Maybe<Activity_Gap_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Activity_Gap_Max_Fields>;
  min?: Maybe<Activity_Gap_Min_Fields>;
  stddev?: Maybe<Activity_Gap_Stddev_Fields>;
  stddev_pop?: Maybe<Activity_Gap_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Activity_Gap_Stddev_Samp_Fields>;
  sum?: Maybe<Activity_Gap_Sum_Fields>;
  var_pop?: Maybe<Activity_Gap_Var_Pop_Fields>;
  var_samp?: Maybe<Activity_Gap_Var_Samp_Fields>;
  variance?: Maybe<Activity_Gap_Variance_Fields>;
};


/** aggregate fields of "activity_gap" */
export type Activity_Gap_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Activity_Gap_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Activity_Gap_Avg_Fields = {
  __typename?: 'activity_gap_avg_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "activity_gap". All fields are combined with a logical 'AND'. */
export type Activity_Gap_Bool_Exp = {
  _and?: InputMaybe<Array<Activity_Gap_Bool_Exp>>;
  _not?: InputMaybe<Activity_Gap_Bool_Exp>;
  _or?: InputMaybe<Array<Activity_Gap_Bool_Exp>>;
  activity_id?: InputMaybe<Bigint_Comparison_Exp>;
  gap_ratio?: InputMaybe<Float_Comparison_Exp>;
};

/** unique or primary key constraints on table "activity_gap" */
export enum Activity_Gap_Constraint {
  /** unique or primary key constraint on columns "activity_id" */
  ActivityGapActivityIdIdx = 'activity_gap_activity_id_idx'
}

/** input type for inserting data into table "activity_gap" */
export type Activity_Gap_Insert_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  gap_ratio?: InputMaybe<Scalars['Float']['input']>;
};

/** aggregate max on columns */
export type Activity_Gap_Max_Fields = {
  __typename?: 'activity_gap_max_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** aggregate min on columns */
export type Activity_Gap_Min_Fields = {
  __typename?: 'activity_gap_min_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** input type for inserting object relation for remote table "activity_gap" */
export type Activity_Gap_Obj_Rel_Insert_Input = {
  data: Activity_Gap_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Activity_Gap_On_Conflict>;
};

/** on_conflict condition type for table "activity_gap" */
export type Activity_Gap_On_Conflict = {
  constraint: Activity_Gap_Constraint;
  update_columns?: Array<Activity_Gap_Update_Column>;
  where?: InputMaybe<Activity_Gap_Bool_Exp>;
};

/** Ordering options when selecting data from "activity_gap". */
export type Activity_Gap_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  gap_ratio?: InputMaybe<Order_By>;
};

/** select columns of table "activity_gap" */
export enum Activity_Gap_Select_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  GapRatio = 'gap_ratio'
}

/** aggregate stddev on columns */
export type Activity_Gap_Stddev_Fields = {
  __typename?: 'activity_gap_stddev_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Activity_Gap_Stddev_Pop_Fields = {
  __typename?: 'activity_gap_stddev_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Activity_Gap_Stddev_Samp_Fields = {
  __typename?: 'activity_gap_stddev_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "activity_gap" */
export type Activity_Gap_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Activity_Gap_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Activity_Gap_Stream_Cursor_Value_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  gap_ratio?: InputMaybe<Scalars['Float']['input']>;
};

/** aggregate sum on columns */
export type Activity_Gap_Sum_Fields = {
  __typename?: 'activity_gap_sum_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** update columns of table "activity_gap" */
export enum Activity_Gap_Update_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  GapRatio = 'gap_ratio'
}

/** aggregate var_pop on columns */
export type Activity_Gap_Var_Pop_Fields = {
  __typename?: 'activity_gap_var_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Activity_Gap_Var_Samp_Fields = {
  __typename?: 'activity_gap_var_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Activity_Gap_Variance_Fields = {
  __typename?: 'activity_gap_variance_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  gap_ratio?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "activity_samples" */
export type Activity_Samples = {
  __typename?: 'activity_samples';
  activity_id: Scalars['bigint']['output'];
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s: Scalars['Int']['output'];
  geom?: Maybe<Scalars['geometry']['output']>;
  hr?: Maybe<Scalars['smallint']['output']>;
  recorded_at: Scalars['timestamptz']['output'];
};

/** aggregated selection of "activity_samples" */
export type Activity_Samples_Aggregate = {
  __typename?: 'activity_samples_aggregate';
  aggregate?: Maybe<Activity_Samples_Aggregate_Fields>;
  nodes: Array<Activity_Samples>;
};

/** aggregate fields of "activity_samples" */
export type Activity_Samples_Aggregate_Fields = {
  __typename?: 'activity_samples_aggregate_fields';
  avg?: Maybe<Activity_Samples_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Activity_Samples_Max_Fields>;
  min?: Maybe<Activity_Samples_Min_Fields>;
  stddev?: Maybe<Activity_Samples_Stddev_Fields>;
  stddev_pop?: Maybe<Activity_Samples_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Activity_Samples_Stddev_Samp_Fields>;
  sum?: Maybe<Activity_Samples_Sum_Fields>;
  var_pop?: Maybe<Activity_Samples_Var_Pop_Fields>;
  var_samp?: Maybe<Activity_Samples_Var_Samp_Fields>;
  variance?: Maybe<Activity_Samples_Variance_Fields>;
};


/** aggregate fields of "activity_samples" */
export type Activity_Samples_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Activity_Samples_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Activity_Samples_Avg_Fields = {
  __typename?: 'activity_samples_avg_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "activity_samples". All fields are combined with a logical 'AND'. */
export type Activity_Samples_Bool_Exp = {
  _and?: InputMaybe<Array<Activity_Samples_Bool_Exp>>;
  _not?: InputMaybe<Activity_Samples_Bool_Exp>;
  _or?: InputMaybe<Array<Activity_Samples_Bool_Exp>>;
  activity_id?: InputMaybe<Bigint_Comparison_Exp>;
  altitude_m?: InputMaybe<Float_Comparison_Exp>;
  distance_m?: InputMaybe<Float_Comparison_Exp>;
  elapsed_s?: InputMaybe<Int_Comparison_Exp>;
  geom?: InputMaybe<Geometry_Comparison_Exp>;
  hr?: InputMaybe<Smallint_Comparison_Exp>;
  recorded_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "activity_samples" */
export enum Activity_Samples_Constraint {
  /** unique or primary key constraint on columns "recorded_at", "activity_id" */
  ActivitySamplesPkey = 'activity_samples_pkey'
}

/** input type for incrementing numeric columns in table "activity_samples" */
export type Activity_Samples_Inc_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  altitude_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['Float']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  hr?: InputMaybe<Scalars['smallint']['input']>;
};

/** input type for inserting data into table "activity_samples" */
export type Activity_Samples_Insert_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  altitude_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['Float']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  geom?: InputMaybe<Scalars['geometry']['input']>;
  hr?: InputMaybe<Scalars['smallint']['input']>;
  recorded_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Activity_Samples_Max_Fields = {
  __typename?: 'activity_samples_max_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Int']['output']>;
  hr?: Maybe<Scalars['smallint']['output']>;
  recorded_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Activity_Samples_Min_Fields = {
  __typename?: 'activity_samples_min_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Int']['output']>;
  hr?: Maybe<Scalars['smallint']['output']>;
  recorded_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "activity_samples" */
export type Activity_Samples_Mutation_Response = {
  __typename?: 'activity_samples_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Activity_Samples>;
};

/** on_conflict condition type for table "activity_samples" */
export type Activity_Samples_On_Conflict = {
  constraint: Activity_Samples_Constraint;
  update_columns?: Array<Activity_Samples_Update_Column>;
  where?: InputMaybe<Activity_Samples_Bool_Exp>;
};

/** Ordering options when selecting data from "activity_samples". */
export type Activity_Samples_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  altitude_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  geom?: InputMaybe<Order_By>;
  hr?: InputMaybe<Order_By>;
  recorded_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: activity_samples */
export type Activity_Samples_Pk_Columns_Input = {
  activity_id: Scalars['bigint']['input'];
  recorded_at: Scalars['timestamptz']['input'];
};

/** select columns of table "activity_samples" */
export enum Activity_Samples_Select_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  AltitudeM = 'altitude_m',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  ElapsedS = 'elapsed_s',
  /** column name */
  Geom = 'geom',
  /** column name */
  Hr = 'hr',
  /** column name */
  RecordedAt = 'recorded_at'
}

/** input type for updating data in table "activity_samples" */
export type Activity_Samples_Set_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  altitude_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['Float']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  geom?: InputMaybe<Scalars['geometry']['input']>;
  hr?: InputMaybe<Scalars['smallint']['input']>;
  recorded_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Activity_Samples_Stddev_Fields = {
  __typename?: 'activity_samples_stddev_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Activity_Samples_Stddev_Pop_Fields = {
  __typename?: 'activity_samples_stddev_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Activity_Samples_Stddev_Samp_Fields = {
  __typename?: 'activity_samples_stddev_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "activity_samples" */
export type Activity_Samples_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Activity_Samples_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Activity_Samples_Stream_Cursor_Value_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  altitude_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['Float']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  geom?: InputMaybe<Scalars['geometry']['input']>;
  hr?: InputMaybe<Scalars['smallint']['input']>;
  recorded_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Activity_Samples_Sum_Fields = {
  __typename?: 'activity_samples_sum_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Int']['output']>;
  hr?: Maybe<Scalars['smallint']['output']>;
};

/** update columns of table "activity_samples" */
export enum Activity_Samples_Update_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  AltitudeM = 'altitude_m',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  ElapsedS = 'elapsed_s',
  /** column name */
  Geom = 'geom',
  /** column name */
  Hr = 'hr',
  /** column name */
  RecordedAt = 'recorded_at'
}

export type Activity_Samples_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Activity_Samples_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Activity_Samples_Set_Input>;
  /** filter the rows which have to be updated */
  where: Activity_Samples_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Activity_Samples_Var_Pop_Fields = {
  __typename?: 'activity_samples_var_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Activity_Samples_Var_Samp_Fields = {
  __typename?: 'activity_samples_var_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Activity_Samples_Variance_Fields = {
  __typename?: 'activity_samples_variance_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  altitude_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  hr?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "activity_streams" */
export type Activity_Streams = {
  __typename?: 'activity_streams';
  /** An object relationship */
  activity: Activities;
  activity_id: Scalars['bigint']['output'];
  id: Scalars['bigint']['output'];
  payload: Scalars['jsonb']['output'];
};


/** columns and relationships of "activity_streams" */
export type Activity_StreamsPayloadArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "activity_streams" */
export type Activity_Streams_Aggregate = {
  __typename?: 'activity_streams_aggregate';
  aggregate?: Maybe<Activity_Streams_Aggregate_Fields>;
  nodes: Array<Activity_Streams>;
};

export type Activity_Streams_Aggregate_Bool_Exp = {
  count?: InputMaybe<Activity_Streams_Aggregate_Bool_Exp_Count>;
};

export type Activity_Streams_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Activity_Streams_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "activity_streams" */
export type Activity_Streams_Aggregate_Fields = {
  __typename?: 'activity_streams_aggregate_fields';
  avg?: Maybe<Activity_Streams_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Activity_Streams_Max_Fields>;
  min?: Maybe<Activity_Streams_Min_Fields>;
  stddev?: Maybe<Activity_Streams_Stddev_Fields>;
  stddev_pop?: Maybe<Activity_Streams_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Activity_Streams_Stddev_Samp_Fields>;
  sum?: Maybe<Activity_Streams_Sum_Fields>;
  var_pop?: Maybe<Activity_Streams_Var_Pop_Fields>;
  var_samp?: Maybe<Activity_Streams_Var_Samp_Fields>;
  variance?: Maybe<Activity_Streams_Variance_Fields>;
};


/** aggregate fields of "activity_streams" */
export type Activity_Streams_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "activity_streams" */
export type Activity_Streams_Aggregate_Order_By = {
  avg?: InputMaybe<Activity_Streams_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Activity_Streams_Max_Order_By>;
  min?: InputMaybe<Activity_Streams_Min_Order_By>;
  stddev?: InputMaybe<Activity_Streams_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Activity_Streams_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Activity_Streams_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Activity_Streams_Sum_Order_By>;
  var_pop?: InputMaybe<Activity_Streams_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Activity_Streams_Var_Samp_Order_By>;
  variance?: InputMaybe<Activity_Streams_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Activity_Streams_Append_Input = {
  payload?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "activity_streams" */
export type Activity_Streams_Arr_Rel_Insert_Input = {
  data: Array<Activity_Streams_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Activity_Streams_On_Conflict>;
};

/** aggregate avg on columns */
export type Activity_Streams_Avg_Fields = {
  __typename?: 'activity_streams_avg_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "activity_streams" */
export type Activity_Streams_Avg_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "activity_streams". All fields are combined with a logical 'AND'. */
export type Activity_Streams_Bool_Exp = {
  _and?: InputMaybe<Array<Activity_Streams_Bool_Exp>>;
  _not?: InputMaybe<Activity_Streams_Bool_Exp>;
  _or?: InputMaybe<Array<Activity_Streams_Bool_Exp>>;
  activity?: InputMaybe<Activities_Bool_Exp>;
  activity_id?: InputMaybe<Bigint_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  payload?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** unique or primary key constraints on table "activity_streams" */
export enum Activity_Streams_Constraint {
  /** unique or primary key constraint on columns "activity_id" */
  ActivityStreamsActivityIdKey = 'activity_streams_activity_id_key',
  /** unique or primary key constraint on columns "id" */
  ActivityStreamsPkey = 'activity_streams_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Activity_Streams_Delete_At_Path_Input = {
  payload?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Activity_Streams_Delete_Elem_Input = {
  payload?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Activity_Streams_Delete_Key_Input = {
  payload?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "activity_streams" */
export type Activity_Streams_Inc_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "activity_streams" */
export type Activity_Streams_Insert_Input = {
  activity?: InputMaybe<Activities_Obj_Rel_Insert_Input>;
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  payload?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type Activity_Streams_Max_Fields = {
  __typename?: 'activity_streams_max_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
};

/** order by max() on columns of table "activity_streams" */
export type Activity_Streams_Max_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Activity_Streams_Min_Fields = {
  __typename?: 'activity_streams_min_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
};

/** order by min() on columns of table "activity_streams" */
export type Activity_Streams_Min_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "activity_streams" */
export type Activity_Streams_Mutation_Response = {
  __typename?: 'activity_streams_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Activity_Streams>;
};

/** on_conflict condition type for table "activity_streams" */
export type Activity_Streams_On_Conflict = {
  constraint: Activity_Streams_Constraint;
  update_columns?: Array<Activity_Streams_Update_Column>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};

/** Ordering options when selecting data from "activity_streams". */
export type Activity_Streams_Order_By = {
  activity?: InputMaybe<Activities_Order_By>;
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  payload?: InputMaybe<Order_By>;
};

/** primary key columns input for table: activity_streams */
export type Activity_Streams_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Activity_Streams_Prepend_Input = {
  payload?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "activity_streams" */
export enum Activity_Streams_Select_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  Id = 'id',
  /** column name */
  Payload = 'payload'
}

/** input type for updating data in table "activity_streams" */
export type Activity_Streams_Set_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  payload?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate stddev on columns */
export type Activity_Streams_Stddev_Fields = {
  __typename?: 'activity_streams_stddev_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "activity_streams" */
export type Activity_Streams_Stddev_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Activity_Streams_Stddev_Pop_Fields = {
  __typename?: 'activity_streams_stddev_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "activity_streams" */
export type Activity_Streams_Stddev_Pop_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Activity_Streams_Stddev_Samp_Fields = {
  __typename?: 'activity_streams_stddev_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "activity_streams" */
export type Activity_Streams_Stddev_Samp_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "activity_streams" */
export type Activity_Streams_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Activity_Streams_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Activity_Streams_Stream_Cursor_Value_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  payload?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate sum on columns */
export type Activity_Streams_Sum_Fields = {
  __typename?: 'activity_streams_sum_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "activity_streams" */
export type Activity_Streams_Sum_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** update columns of table "activity_streams" */
export enum Activity_Streams_Update_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  Payload = 'payload'
}

export type Activity_Streams_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Activity_Streams_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Activity_Streams_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Activity_Streams_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Activity_Streams_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Activity_Streams_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Activity_Streams_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Activity_Streams_Set_Input>;
  /** filter the rows which have to be updated */
  where: Activity_Streams_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Activity_Streams_Var_Pop_Fields = {
  __typename?: 'activity_streams_var_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "activity_streams" */
export type Activity_Streams_Var_Pop_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Activity_Streams_Var_Samp_Fields = {
  __typename?: 'activity_streams_var_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "activity_streams" */
export type Activity_Streams_Var_Samp_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Activity_Streams_Variance_Fields = {
  __typename?: 'activity_streams_variance_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "activity_streams" */
export type Activity_Streams_Variance_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** In-flight OAuth2 authorization requests. */
export type AuthOauth2AuthRequests = {
  __typename?: 'authOauth2AuthRequests';
  authTime?: Maybe<Scalars['timestamptz']['output']>;
  /** An array relationship */
  authorizationCodes: Array<AuthOauth2AuthorizationCodes>;
  /** An aggregate relationship */
  authorizationCodes_aggregate: AuthOauth2AuthorizationCodes_Aggregate;
  /** An object relationship */
  client: AuthOauth2Clients;
  clientId: Scalars['String']['output'];
  codeChallenge?: Maybe<Scalars['String']['output']>;
  codeChallengeMethod?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  done: Scalars['Boolean']['output'];
  expiresAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  nonce?: Maybe<Scalars['String']['output']>;
  redirectUri: Scalars['String']['output'];
  /** An array relationship */
  refreshTokens: Array<AuthOauth2RefreshTokens>;
  /** An aggregate relationship */
  refreshTokens_aggregate: AuthOauth2RefreshTokens_Aggregate;
  resource?: Maybe<Scalars['String']['output']>;
  responseType: Scalars['String']['output'];
  scopes: Array<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  user?: Maybe<Users>;
  userId?: Maybe<Scalars['uuid']['output']>;
};


/** In-flight OAuth2 authorization requests. */
export type AuthOauth2AuthRequestsAuthorizationCodesArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


/** In-flight OAuth2 authorization requests. */
export type AuthOauth2AuthRequestsAuthorizationCodes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


/** In-flight OAuth2 authorization requests. */
export type AuthOauth2AuthRequestsRefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


/** In-flight OAuth2 authorization requests. */
export type AuthOauth2AuthRequestsRefreshTokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};

/** aggregated selection of "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Aggregate = {
  __typename?: 'authOauth2AuthRequests_aggregate';
  aggregate?: Maybe<AuthOauth2AuthRequests_Aggregate_Fields>;
  nodes: Array<AuthOauth2AuthRequests>;
};

export type AuthOauth2AuthRequests_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Bool_Exp_Count>;
};

export type AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_And = {
  arguments: AuthOauth2AuthRequests_Select_Column_AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_Or = {
  arguments: AuthOauth2AuthRequests_Select_Column_AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type AuthOauth2AuthRequests_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Aggregate_Fields = {
  __typename?: 'authOauth2AuthRequests_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthOauth2AuthRequests_Max_Fields>;
  min?: Maybe<AuthOauth2AuthRequests_Min_Fields>;
};


/** aggregate fields of "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthOauth2AuthRequests_Max_Order_By>;
  min?: InputMaybe<AuthOauth2AuthRequests_Min_Order_By>;
};

/** input type for inserting array relation for remote table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Arr_Rel_Insert_Input = {
  data: Array<AuthOauth2AuthRequests_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthOauth2AuthRequests_On_Conflict>;
};

/** Boolean expression to filter rows from the table "auth.oauth2_auth_requests". All fields are combined with a logical 'AND'. */
export type AuthOauth2AuthRequests_Bool_Exp = {
  _and?: InputMaybe<Array<AuthOauth2AuthRequests_Bool_Exp>>;
  _not?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  _or?: InputMaybe<Array<AuthOauth2AuthRequests_Bool_Exp>>;
  authTime?: InputMaybe<Timestamptz_Comparison_Exp>;
  authorizationCodes?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
  authorizationCodes_aggregate?: InputMaybe<AuthOauth2AuthorizationCodes_Aggregate_Bool_Exp>;
  client?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
  clientId?: InputMaybe<String_Comparison_Exp>;
  codeChallenge?: InputMaybe<String_Comparison_Exp>;
  codeChallengeMethod?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  done?: InputMaybe<Boolean_Comparison_Exp>;
  expiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  nonce?: InputMaybe<String_Comparison_Exp>;
  redirectUri?: InputMaybe<String_Comparison_Exp>;
  refreshTokens?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
  refreshTokens_aggregate?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Bool_Exp>;
  resource?: InputMaybe<String_Comparison_Exp>;
  responseType?: InputMaybe<String_Comparison_Exp>;
  scopes?: InputMaybe<String_Array_Comparison_Exp>;
  state?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.oauth2_auth_requests" */
export enum AuthOauth2AuthRequests_Constraint {
  /** unique or primary key constraint on columns "id" */
  Oauth2AuthRequestsPkey = 'oauth2_auth_requests_pkey'
}

/** input type for inserting data into table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Insert_Input = {
  authTime?: InputMaybe<Scalars['timestamptz']['input']>;
  authorizationCodes?: InputMaybe<AuthOauth2AuthorizationCodes_Arr_Rel_Insert_Input>;
  client?: InputMaybe<AuthOauth2Clients_Obj_Rel_Insert_Input>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  codeChallenge?: InputMaybe<Scalars['String']['input']>;
  codeChallengeMethod?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  done?: InputMaybe<Scalars['Boolean']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  nonce?: InputMaybe<Scalars['String']['input']>;
  redirectUri?: InputMaybe<Scalars['String']['input']>;
  refreshTokens?: InputMaybe<AuthOauth2RefreshTokens_Arr_Rel_Insert_Input>;
  resource?: InputMaybe<Scalars['String']['input']>;
  responseType?: InputMaybe<Scalars['String']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  state?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthOauth2AuthRequests_Max_Fields = {
  __typename?: 'authOauth2AuthRequests_max_fields';
  authTime?: Maybe<Scalars['timestamptz']['output']>;
  clientId?: Maybe<Scalars['String']['output']>;
  codeChallenge?: Maybe<Scalars['String']['output']>;
  codeChallengeMethod?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  nonce?: Maybe<Scalars['String']['output']>;
  redirectUri?: Maybe<Scalars['String']['output']>;
  resource?: Maybe<Scalars['String']['output']>;
  responseType?: Maybe<Scalars['String']['output']>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  state?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Max_Order_By = {
  authTime?: InputMaybe<Order_By>;
  clientId?: InputMaybe<Order_By>;
  codeChallenge?: InputMaybe<Order_By>;
  codeChallengeMethod?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  nonce?: InputMaybe<Order_By>;
  redirectUri?: InputMaybe<Order_By>;
  resource?: InputMaybe<Order_By>;
  responseType?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  state?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthOauth2AuthRequests_Min_Fields = {
  __typename?: 'authOauth2AuthRequests_min_fields';
  authTime?: Maybe<Scalars['timestamptz']['output']>;
  clientId?: Maybe<Scalars['String']['output']>;
  codeChallenge?: Maybe<Scalars['String']['output']>;
  codeChallengeMethod?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  nonce?: Maybe<Scalars['String']['output']>;
  redirectUri?: Maybe<Scalars['String']['output']>;
  resource?: Maybe<Scalars['String']['output']>;
  responseType?: Maybe<Scalars['String']['output']>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  state?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Min_Order_By = {
  authTime?: InputMaybe<Order_By>;
  clientId?: InputMaybe<Order_By>;
  codeChallenge?: InputMaybe<Order_By>;
  codeChallengeMethod?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  nonce?: InputMaybe<Order_By>;
  redirectUri?: InputMaybe<Order_By>;
  resource?: InputMaybe<Order_By>;
  responseType?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  state?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Mutation_Response = {
  __typename?: 'authOauth2AuthRequests_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthOauth2AuthRequests>;
};

/** input type for inserting object relation for remote table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Obj_Rel_Insert_Input = {
  data: AuthOauth2AuthRequests_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthOauth2AuthRequests_On_Conflict>;
};

/** on_conflict condition type for table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_On_Conflict = {
  constraint: AuthOauth2AuthRequests_Constraint;
  update_columns?: Array<AuthOauth2AuthRequests_Update_Column>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.oauth2_auth_requests". */
export type AuthOauth2AuthRequests_Order_By = {
  authTime?: InputMaybe<Order_By>;
  authorizationCodes_aggregate?: InputMaybe<AuthOauth2AuthorizationCodes_Aggregate_Order_By>;
  client?: InputMaybe<AuthOauth2Clients_Order_By>;
  clientId?: InputMaybe<Order_By>;
  codeChallenge?: InputMaybe<Order_By>;
  codeChallengeMethod?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  done?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  nonce?: InputMaybe<Order_By>;
  redirectUri?: InputMaybe<Order_By>;
  refreshTokens_aggregate?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Order_By>;
  resource?: InputMaybe<Order_By>;
  responseType?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  state?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.oauth2_auth_requests */
export type AuthOauth2AuthRequests_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.oauth2_auth_requests" */
export enum AuthOauth2AuthRequests_Select_Column {
  /** column name */
  AuthTime = 'authTime',
  /** column name */
  ClientId = 'clientId',
  /** column name */
  CodeChallenge = 'codeChallenge',
  /** column name */
  CodeChallengeMethod = 'codeChallengeMethod',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Done = 'done',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id',
  /** column name */
  Nonce = 'nonce',
  /** column name */
  RedirectUri = 'redirectUri',
  /** column name */
  Resource = 'resource',
  /** column name */
  ResponseType = 'responseType',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  State = 'state',
  /** column name */
  UserId = 'userId'
}

/** select "authOauth2AuthRequests_aggregate_bool_exp_bool_and_arguments_columns" columns of table "auth.oauth2_auth_requests" */
export enum AuthOauth2AuthRequests_Select_Column_AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  Done = 'done'
}

/** select "authOauth2AuthRequests_aggregate_bool_exp_bool_or_arguments_columns" columns of table "auth.oauth2_auth_requests" */
export enum AuthOauth2AuthRequests_Select_Column_AuthOauth2AuthRequests_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  Done = 'done'
}

/** input type for updating data in table "auth.oauth2_auth_requests" */
export type AuthOauth2AuthRequests_Set_Input = {
  authTime?: InputMaybe<Scalars['timestamptz']['input']>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  codeChallenge?: InputMaybe<Scalars['String']['input']>;
  codeChallengeMethod?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  done?: InputMaybe<Scalars['Boolean']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  nonce?: InputMaybe<Scalars['String']['input']>;
  redirectUri?: InputMaybe<Scalars['String']['input']>;
  resource?: InputMaybe<Scalars['String']['input']>;
  responseType?: InputMaybe<Scalars['String']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  state?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "authOauth2AuthRequests" */
export type AuthOauth2AuthRequests_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthOauth2AuthRequests_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthOauth2AuthRequests_Stream_Cursor_Value_Input = {
  authTime?: InputMaybe<Scalars['timestamptz']['input']>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  codeChallenge?: InputMaybe<Scalars['String']['input']>;
  codeChallengeMethod?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  done?: InputMaybe<Scalars['Boolean']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  nonce?: InputMaybe<Scalars['String']['input']>;
  redirectUri?: InputMaybe<Scalars['String']['input']>;
  resource?: InputMaybe<Scalars['String']['input']>;
  responseType?: InputMaybe<Scalars['String']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  state?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.oauth2_auth_requests" */
export enum AuthOauth2AuthRequests_Update_Column {
  /** column name */
  AuthTime = 'authTime',
  /** column name */
  ClientId = 'clientId',
  /** column name */
  CodeChallenge = 'codeChallenge',
  /** column name */
  CodeChallengeMethod = 'codeChallengeMethod',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Done = 'done',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id',
  /** column name */
  Nonce = 'nonce',
  /** column name */
  RedirectUri = 'redirectUri',
  /** column name */
  Resource = 'resource',
  /** column name */
  ResponseType = 'responseType',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  State = 'state',
  /** column name */
  UserId = 'userId'
}

export type AuthOauth2AuthRequests_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthOauth2AuthRequests_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthOauth2AuthRequests_Bool_Exp;
};

/** OAuth2 authorization codes pending exchange for tokens. */
export type AuthOauth2AuthorizationCodes = {
  __typename?: 'authOauth2AuthorizationCodes';
  /** An object relationship */
  authRequest: AuthOauth2AuthRequests;
  authRequestId: Scalars['uuid']['output'];
  codeHash: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  expiresAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
};

/** aggregated selection of "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Aggregate = {
  __typename?: 'authOauth2AuthorizationCodes_aggregate';
  aggregate?: Maybe<AuthOauth2AuthorizationCodes_Aggregate_Fields>;
  nodes: Array<AuthOauth2AuthorizationCodes>;
};

export type AuthOauth2AuthorizationCodes_Aggregate_Bool_Exp = {
  count?: InputMaybe<AuthOauth2AuthorizationCodes_Aggregate_Bool_Exp_Count>;
};

export type AuthOauth2AuthorizationCodes_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Aggregate_Fields = {
  __typename?: 'authOauth2AuthorizationCodes_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthOauth2AuthorizationCodes_Max_Fields>;
  min?: Maybe<AuthOauth2AuthorizationCodes_Min_Fields>;
};


/** aggregate fields of "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthOauth2AuthorizationCodes_Max_Order_By>;
  min?: InputMaybe<AuthOauth2AuthorizationCodes_Min_Order_By>;
};

/** input type for inserting array relation for remote table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Arr_Rel_Insert_Input = {
  data: Array<AuthOauth2AuthorizationCodes_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthOauth2AuthorizationCodes_On_Conflict>;
};

/** Boolean expression to filter rows from the table "auth.oauth2_authorization_codes". All fields are combined with a logical 'AND'. */
export type AuthOauth2AuthorizationCodes_Bool_Exp = {
  _and?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Bool_Exp>>;
  _not?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
  _or?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Bool_Exp>>;
  authRequest?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  authRequestId?: InputMaybe<Uuid_Comparison_Exp>;
  codeHash?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  expiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.oauth2_authorization_codes" */
export enum AuthOauth2AuthorizationCodes_Constraint {
  /** unique or primary key constraint on columns "code_hash" */
  Oauth2AuthorizationCodesCodeHashKey = 'oauth2_authorization_codes_code_hash_key',
  /** unique or primary key constraint on columns "id" */
  Oauth2AuthorizationCodesPkey = 'oauth2_authorization_codes_pkey'
}

/** input type for inserting data into table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Insert_Input = {
  authRequest?: InputMaybe<AuthOauth2AuthRequests_Obj_Rel_Insert_Input>;
  authRequestId?: InputMaybe<Scalars['uuid']['input']>;
  codeHash?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthOauth2AuthorizationCodes_Max_Fields = {
  __typename?: 'authOauth2AuthorizationCodes_max_fields';
  authRequestId?: Maybe<Scalars['uuid']['output']>;
  codeHash?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Max_Order_By = {
  authRequestId?: InputMaybe<Order_By>;
  codeHash?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthOauth2AuthorizationCodes_Min_Fields = {
  __typename?: 'authOauth2AuthorizationCodes_min_fields';
  authRequestId?: Maybe<Scalars['uuid']['output']>;
  codeHash?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Min_Order_By = {
  authRequestId?: InputMaybe<Order_By>;
  codeHash?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Mutation_Response = {
  __typename?: 'authOauth2AuthorizationCodes_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthOauth2AuthorizationCodes>;
};

/** on_conflict condition type for table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_On_Conflict = {
  constraint: AuthOauth2AuthorizationCodes_Constraint;
  update_columns?: Array<AuthOauth2AuthorizationCodes_Update_Column>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.oauth2_authorization_codes". */
export type AuthOauth2AuthorizationCodes_Order_By = {
  authRequest?: InputMaybe<AuthOauth2AuthRequests_Order_By>;
  authRequestId?: InputMaybe<Order_By>;
  codeHash?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.oauth2_authorization_codes */
export type AuthOauth2AuthorizationCodes_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.oauth2_authorization_codes" */
export enum AuthOauth2AuthorizationCodes_Select_Column {
  /** column name */
  AuthRequestId = 'authRequestId',
  /** column name */
  CodeHash = 'codeHash',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id'
}

/** input type for updating data in table "auth.oauth2_authorization_codes" */
export type AuthOauth2AuthorizationCodes_Set_Input = {
  authRequestId?: InputMaybe<Scalars['uuid']['input']>;
  codeHash?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "authOauth2AuthorizationCodes" */
export type AuthOauth2AuthorizationCodes_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthOauth2AuthorizationCodes_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthOauth2AuthorizationCodes_Stream_Cursor_Value_Input = {
  authRequestId?: InputMaybe<Scalars['uuid']['input']>;
  codeHash?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.oauth2_authorization_codes" */
export enum AuthOauth2AuthorizationCodes_Update_Column {
  /** column name */
  AuthRequestId = 'authRequestId',
  /** column name */
  CodeHash = 'codeHash',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id'
}

export type AuthOauth2AuthorizationCodes_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthOauth2AuthorizationCodes_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthOauth2AuthorizationCodes_Bool_Exp;
};

/** Registered OAuth2 client applications for the identity provider. */
export type AuthOauth2Clients = {
  __typename?: 'authOauth2Clients';
  /** An array relationship */
  authRequests: Array<AuthOauth2AuthRequests>;
  /** An aggregate relationship */
  authRequests_aggregate: AuthOauth2AuthRequests_Aggregate;
  clientId: Scalars['String']['output'];
  clientSecretHash?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  createdByUser?: Maybe<Users>;
  metadata?: Maybe<Scalars['jsonb']['output']>;
  metadataDocumentFetchedAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An array relationship */
  oauth2RefreshTokens: Array<AuthOauth2RefreshTokens>;
  /** An aggregate relationship */
  oauth2RefreshTokens_aggregate: AuthOauth2RefreshTokens_Aggregate;
  redirectUris: Array<Scalars['String']['output']>;
  scopes: Array<Scalars['String']['output']>;
  type: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};


/** Registered OAuth2 client applications for the identity provider. */
export type AuthOauth2ClientsAuthRequestsArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


/** Registered OAuth2 client applications for the identity provider. */
export type AuthOauth2ClientsAuthRequests_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


/** Registered OAuth2 client applications for the identity provider. */
export type AuthOauth2ClientsMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** Registered OAuth2 client applications for the identity provider. */
export type AuthOauth2ClientsOauth2RefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


/** Registered OAuth2 client applications for the identity provider. */
export type AuthOauth2ClientsOauth2RefreshTokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};

/** aggregated selection of "auth.oauth2_clients" */
export type AuthOauth2Clients_Aggregate = {
  __typename?: 'authOauth2Clients_aggregate';
  aggregate?: Maybe<AuthOauth2Clients_Aggregate_Fields>;
  nodes: Array<AuthOauth2Clients>;
};

/** aggregate fields of "auth.oauth2_clients" */
export type AuthOauth2Clients_Aggregate_Fields = {
  __typename?: 'authOauth2Clients_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthOauth2Clients_Max_Fields>;
  min?: Maybe<AuthOauth2Clients_Min_Fields>;
};


/** aggregate fields of "auth.oauth2_clients" */
export type AuthOauth2Clients_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthOauth2Clients_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type AuthOauth2Clients_Append_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "auth.oauth2_clients". All fields are combined with a logical 'AND'. */
export type AuthOauth2Clients_Bool_Exp = {
  _and?: InputMaybe<Array<AuthOauth2Clients_Bool_Exp>>;
  _not?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
  _or?: InputMaybe<Array<AuthOauth2Clients_Bool_Exp>>;
  authRequests?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  authRequests_aggregate?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Bool_Exp>;
  clientId?: InputMaybe<String_Comparison_Exp>;
  clientSecretHash?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  createdByUser?: InputMaybe<Users_Bool_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  metadataDocumentFetchedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  oauth2RefreshTokens?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
  oauth2RefreshTokens_aggregate?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Bool_Exp>;
  redirectUris?: InputMaybe<String_Array_Comparison_Exp>;
  scopes?: InputMaybe<String_Array_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.oauth2_clients" */
export enum AuthOauth2Clients_Constraint {
  /** unique or primary key constraint on columns "client_id" */
  Oauth2ClientsPkey = 'oauth2_clients_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type AuthOauth2Clients_Delete_At_Path_Input = {
  metadata?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type AuthOauth2Clients_Delete_Elem_Input = {
  metadata?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type AuthOauth2Clients_Delete_Key_Input = {
  metadata?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "auth.oauth2_clients" */
export type AuthOauth2Clients_Insert_Input = {
  authRequests?: InputMaybe<AuthOauth2AuthRequests_Arr_Rel_Insert_Input>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  clientSecretHash?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  createdByUser?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  metadataDocumentFetchedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  oauth2RefreshTokens?: InputMaybe<AuthOauth2RefreshTokens_Arr_Rel_Insert_Input>;
  redirectUris?: InputMaybe<Array<Scalars['String']['input']>>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  type?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type AuthOauth2Clients_Max_Fields = {
  __typename?: 'authOauth2Clients_max_fields';
  clientId?: Maybe<Scalars['String']['output']>;
  clientSecretHash?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  metadataDocumentFetchedAt?: Maybe<Scalars['timestamptz']['output']>;
  redirectUris?: Maybe<Array<Scalars['String']['output']>>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type AuthOauth2Clients_Min_Fields = {
  __typename?: 'authOauth2Clients_min_fields';
  clientId?: Maybe<Scalars['String']['output']>;
  clientSecretHash?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  metadataDocumentFetchedAt?: Maybe<Scalars['timestamptz']['output']>;
  redirectUris?: Maybe<Array<Scalars['String']['output']>>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "auth.oauth2_clients" */
export type AuthOauth2Clients_Mutation_Response = {
  __typename?: 'authOauth2Clients_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthOauth2Clients>;
};

/** input type for inserting object relation for remote table "auth.oauth2_clients" */
export type AuthOauth2Clients_Obj_Rel_Insert_Input = {
  data: AuthOauth2Clients_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthOauth2Clients_On_Conflict>;
};

/** on_conflict condition type for table "auth.oauth2_clients" */
export type AuthOauth2Clients_On_Conflict = {
  constraint: AuthOauth2Clients_Constraint;
  update_columns?: Array<AuthOauth2Clients_Update_Column>;
  where?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.oauth2_clients". */
export type AuthOauth2Clients_Order_By = {
  authRequests_aggregate?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Order_By>;
  clientId?: InputMaybe<Order_By>;
  clientSecretHash?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  createdByUser?: InputMaybe<Users_Order_By>;
  metadata?: InputMaybe<Order_By>;
  metadataDocumentFetchedAt?: InputMaybe<Order_By>;
  oauth2RefreshTokens_aggregate?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Order_By>;
  redirectUris?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.oauth2_clients */
export type AuthOauth2Clients_Pk_Columns_Input = {
  clientId: Scalars['String']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type AuthOauth2Clients_Prepend_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "auth.oauth2_clients" */
export enum AuthOauth2Clients_Select_Column {
  /** column name */
  ClientId = 'clientId',
  /** column name */
  ClientSecretHash = 'clientSecretHash',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatedBy = 'createdBy',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  MetadataDocumentFetchedAt = 'metadataDocumentFetchedAt',
  /** column name */
  RedirectUris = 'redirectUris',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "auth.oauth2_clients" */
export type AuthOauth2Clients_Set_Input = {
  clientId?: InputMaybe<Scalars['String']['input']>;
  clientSecretHash?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  metadataDocumentFetchedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  redirectUris?: InputMaybe<Array<Scalars['String']['input']>>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  type?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "authOauth2Clients" */
export type AuthOauth2Clients_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthOauth2Clients_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthOauth2Clients_Stream_Cursor_Value_Input = {
  clientId?: InputMaybe<Scalars['String']['input']>;
  clientSecretHash?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  metadataDocumentFetchedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  redirectUris?: InputMaybe<Array<Scalars['String']['input']>>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  type?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "auth.oauth2_clients" */
export enum AuthOauth2Clients_Update_Column {
  /** column name */
  ClientId = 'clientId',
  /** column name */
  ClientSecretHash = 'clientSecretHash',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatedBy = 'createdBy',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  MetadataDocumentFetchedAt = 'metadataDocumentFetchedAt',
  /** column name */
  RedirectUris = 'redirectUris',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type AuthOauth2Clients_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<AuthOauth2Clients_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<AuthOauth2Clients_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<AuthOauth2Clients_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<AuthOauth2Clients_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<AuthOauth2Clients_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthOauth2Clients_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthOauth2Clients_Bool_Exp;
};

/** OAuth2 refresh tokens with client and scope binding. */
export type AuthOauth2RefreshTokens = {
  __typename?: 'authOauth2RefreshTokens';
  /** An object relationship */
  authRequest?: Maybe<AuthOauth2AuthRequests>;
  authRequestId?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  client: AuthOauth2Clients;
  clientId: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  expiresAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  scopes: Array<Scalars['String']['output']>;
  tokenHash: Scalars['String']['output'];
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};

/** aggregated selection of "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Aggregate = {
  __typename?: 'authOauth2RefreshTokens_aggregate';
  aggregate?: Maybe<AuthOauth2RefreshTokens_Aggregate_Fields>;
  nodes: Array<AuthOauth2RefreshTokens>;
};

export type AuthOauth2RefreshTokens_Aggregate_Bool_Exp = {
  count?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Bool_Exp_Count>;
};

export type AuthOauth2RefreshTokens_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Aggregate_Fields = {
  __typename?: 'authOauth2RefreshTokens_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthOauth2RefreshTokens_Max_Fields>;
  min?: Maybe<AuthOauth2RefreshTokens_Min_Fields>;
};


/** aggregate fields of "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthOauth2RefreshTokens_Max_Order_By>;
  min?: InputMaybe<AuthOauth2RefreshTokens_Min_Order_By>;
};

/** input type for inserting array relation for remote table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Arr_Rel_Insert_Input = {
  data: Array<AuthOauth2RefreshTokens_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthOauth2RefreshTokens_On_Conflict>;
};

/** Boolean expression to filter rows from the table "auth.oauth2_refresh_tokens". All fields are combined with a logical 'AND'. */
export type AuthOauth2RefreshTokens_Bool_Exp = {
  _and?: InputMaybe<Array<AuthOauth2RefreshTokens_Bool_Exp>>;
  _not?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
  _or?: InputMaybe<Array<AuthOauth2RefreshTokens_Bool_Exp>>;
  authRequest?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  authRequestId?: InputMaybe<Uuid_Comparison_Exp>;
  client?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
  clientId?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  expiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  scopes?: InputMaybe<String_Array_Comparison_Exp>;
  tokenHash?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.oauth2_refresh_tokens" */
export enum AuthOauth2RefreshTokens_Constraint {
  /** unique or primary key constraint on columns "id" */
  Oauth2RefreshTokensPkey = 'oauth2_refresh_tokens_pkey',
  /** unique or primary key constraint on columns "token_hash" */
  Oauth2RefreshTokensTokenHashKey = 'oauth2_refresh_tokens_token_hash_key'
}

/** input type for inserting data into table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Insert_Input = {
  authRequest?: InputMaybe<AuthOauth2AuthRequests_Obj_Rel_Insert_Input>;
  authRequestId?: InputMaybe<Scalars['uuid']['input']>;
  client?: InputMaybe<AuthOauth2Clients_Obj_Rel_Insert_Input>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  tokenHash?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthOauth2RefreshTokens_Max_Fields = {
  __typename?: 'authOauth2RefreshTokens_max_fields';
  authRequestId?: Maybe<Scalars['uuid']['output']>;
  clientId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  tokenHash?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Max_Order_By = {
  authRequestId?: InputMaybe<Order_By>;
  clientId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  tokenHash?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthOauth2RefreshTokens_Min_Fields = {
  __typename?: 'authOauth2RefreshTokens_min_fields';
  authRequestId?: Maybe<Scalars['uuid']['output']>;
  clientId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  tokenHash?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Min_Order_By = {
  authRequestId?: InputMaybe<Order_By>;
  clientId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  tokenHash?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Mutation_Response = {
  __typename?: 'authOauth2RefreshTokens_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthOauth2RefreshTokens>;
};

/** on_conflict condition type for table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_On_Conflict = {
  constraint: AuthOauth2RefreshTokens_Constraint;
  update_columns?: Array<AuthOauth2RefreshTokens_Update_Column>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.oauth2_refresh_tokens". */
export type AuthOauth2RefreshTokens_Order_By = {
  authRequest?: InputMaybe<AuthOauth2AuthRequests_Order_By>;
  authRequestId?: InputMaybe<Order_By>;
  client?: InputMaybe<AuthOauth2Clients_Order_By>;
  clientId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  tokenHash?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.oauth2_refresh_tokens */
export type AuthOauth2RefreshTokens_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.oauth2_refresh_tokens" */
export enum AuthOauth2RefreshTokens_Select_Column {
  /** column name */
  AuthRequestId = 'authRequestId',
  /** column name */
  ClientId = 'clientId',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  TokenHash = 'tokenHash',
  /** column name */
  UserId = 'userId'
}

/** input type for updating data in table "auth.oauth2_refresh_tokens" */
export type AuthOauth2RefreshTokens_Set_Input = {
  authRequestId?: InputMaybe<Scalars['uuid']['input']>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  tokenHash?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "authOauth2RefreshTokens" */
export type AuthOauth2RefreshTokens_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthOauth2RefreshTokens_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthOauth2RefreshTokens_Stream_Cursor_Value_Input = {
  authRequestId?: InputMaybe<Scalars['uuid']['input']>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  tokenHash?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.oauth2_refresh_tokens" */
export enum AuthOauth2RefreshTokens_Update_Column {
  /** column name */
  AuthRequestId = 'authRequestId',
  /** column name */
  ClientId = 'clientId',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  TokenHash = 'tokenHash',
  /** column name */
  UserId = 'userId'
}

export type AuthOauth2RefreshTokens_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthOauth2RefreshTokens_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthOauth2RefreshTokens_Bool_Exp;
};

/** Oauth requests, inserted before redirecting to the provider's site. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthProviderRequests = {
  __typename?: 'authProviderRequests';
  id: Scalars['uuid']['output'];
  options?: Maybe<Scalars['jsonb']['output']>;
};


/** Oauth requests, inserted before redirecting to the provider's site. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthProviderRequestsOptionsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "auth.provider_requests" */
export type AuthProviderRequests_Aggregate = {
  __typename?: 'authProviderRequests_aggregate';
  aggregate?: Maybe<AuthProviderRequests_Aggregate_Fields>;
  nodes: Array<AuthProviderRequests>;
};

/** aggregate fields of "auth.provider_requests" */
export type AuthProviderRequests_Aggregate_Fields = {
  __typename?: 'authProviderRequests_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthProviderRequests_Max_Fields>;
  min?: Maybe<AuthProviderRequests_Min_Fields>;
};


/** aggregate fields of "auth.provider_requests" */
export type AuthProviderRequests_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthProviderRequests_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type AuthProviderRequests_Append_Input = {
  options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "auth.provider_requests". All fields are combined with a logical 'AND'. */
export type AuthProviderRequests_Bool_Exp = {
  _and?: InputMaybe<Array<AuthProviderRequests_Bool_Exp>>;
  _not?: InputMaybe<AuthProviderRequests_Bool_Exp>;
  _or?: InputMaybe<Array<AuthProviderRequests_Bool_Exp>>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  options?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.provider_requests" */
export enum AuthProviderRequests_Constraint {
  /** unique or primary key constraint on columns "id" */
  ProviderRequestsPkey = 'provider_requests_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type AuthProviderRequests_Delete_At_Path_Input = {
  options?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type AuthProviderRequests_Delete_Elem_Input = {
  options?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type AuthProviderRequests_Delete_Key_Input = {
  options?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "auth.provider_requests" */
export type AuthProviderRequests_Insert_Input = {
  id?: InputMaybe<Scalars['uuid']['input']>;
  options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type AuthProviderRequests_Max_Fields = {
  __typename?: 'authProviderRequests_max_fields';
  id?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type AuthProviderRequests_Min_Fields = {
  __typename?: 'authProviderRequests_min_fields';
  id?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "auth.provider_requests" */
export type AuthProviderRequests_Mutation_Response = {
  __typename?: 'authProviderRequests_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthProviderRequests>;
};

/** on_conflict condition type for table "auth.provider_requests" */
export type AuthProviderRequests_On_Conflict = {
  constraint: AuthProviderRequests_Constraint;
  update_columns?: Array<AuthProviderRequests_Update_Column>;
  where?: InputMaybe<AuthProviderRequests_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.provider_requests". */
export type AuthProviderRequests_Order_By = {
  id?: InputMaybe<Order_By>;
  options?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.provider_requests */
export type AuthProviderRequests_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type AuthProviderRequests_Prepend_Input = {
  options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "auth.provider_requests" */
export enum AuthProviderRequests_Select_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Options = 'options'
}

/** input type for updating data in table "auth.provider_requests" */
export type AuthProviderRequests_Set_Input = {
  id?: InputMaybe<Scalars['uuid']['input']>;
  options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Streaming cursor of the table "authProviderRequests" */
export type AuthProviderRequests_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthProviderRequests_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthProviderRequests_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['uuid']['input']>;
  options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** update columns of table "auth.provider_requests" */
export enum AuthProviderRequests_Update_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Options = 'options'
}

export type AuthProviderRequests_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<AuthProviderRequests_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<AuthProviderRequests_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<AuthProviderRequests_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<AuthProviderRequests_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<AuthProviderRequests_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthProviderRequests_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthProviderRequests_Bool_Exp;
};

/** List of available Oauth providers. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthProviders = {
  __typename?: 'authProviders';
  id: Scalars['String']['output'];
  /** An array relationship */
  userProviders: Array<AuthUserProviders>;
  /** An aggregate relationship */
  userProviders_aggregate: AuthUserProviders_Aggregate;
};


/** List of available Oauth providers. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthProvidersUserProvidersArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


/** List of available Oauth providers. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthProvidersUserProviders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};

/** aggregated selection of "auth.providers" */
export type AuthProviders_Aggregate = {
  __typename?: 'authProviders_aggregate';
  aggregate?: Maybe<AuthProviders_Aggregate_Fields>;
  nodes: Array<AuthProviders>;
};

/** aggregate fields of "auth.providers" */
export type AuthProviders_Aggregate_Fields = {
  __typename?: 'authProviders_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthProviders_Max_Fields>;
  min?: Maybe<AuthProviders_Min_Fields>;
};


/** aggregate fields of "auth.providers" */
export type AuthProviders_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthProviders_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "auth.providers". All fields are combined with a logical 'AND'. */
export type AuthProviders_Bool_Exp = {
  _and?: InputMaybe<Array<AuthProviders_Bool_Exp>>;
  _not?: InputMaybe<AuthProviders_Bool_Exp>;
  _or?: InputMaybe<Array<AuthProviders_Bool_Exp>>;
  id?: InputMaybe<String_Comparison_Exp>;
  userProviders?: InputMaybe<AuthUserProviders_Bool_Exp>;
  userProviders_aggregate?: InputMaybe<AuthUserProviders_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "auth.providers" */
export enum AuthProviders_Constraint {
  /** unique or primary key constraint on columns "id" */
  ProvidersPkey = 'providers_pkey'
}

/** input type for inserting data into table "auth.providers" */
export type AuthProviders_Insert_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  userProviders?: InputMaybe<AuthUserProviders_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type AuthProviders_Max_Fields = {
  __typename?: 'authProviders_max_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type AuthProviders_Min_Fields = {
  __typename?: 'authProviders_min_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "auth.providers" */
export type AuthProviders_Mutation_Response = {
  __typename?: 'authProviders_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthProviders>;
};

/** input type for inserting object relation for remote table "auth.providers" */
export type AuthProviders_Obj_Rel_Insert_Input = {
  data: AuthProviders_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthProviders_On_Conflict>;
};

/** on_conflict condition type for table "auth.providers" */
export type AuthProviders_On_Conflict = {
  constraint: AuthProviders_Constraint;
  update_columns?: Array<AuthProviders_Update_Column>;
  where?: InputMaybe<AuthProviders_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.providers". */
export type AuthProviders_Order_By = {
  id?: InputMaybe<Order_By>;
  userProviders_aggregate?: InputMaybe<AuthUserProviders_Aggregate_Order_By>;
};

/** primary key columns input for table: auth.providers */
export type AuthProviders_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** select columns of table "auth.providers" */
export enum AuthProviders_Select_Column {
  /** column name */
  Id = 'id'
}

/** input type for updating data in table "auth.providers" */
export type AuthProviders_Set_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "authProviders" */
export type AuthProviders_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthProviders_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthProviders_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "auth.providers" */
export enum AuthProviders_Update_Column {
  /** column name */
  Id = 'id'
}

export type AuthProviders_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthProviders_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthProviders_Bool_Exp;
};

/** columns and relationships of "auth.refresh_token_types" */
export type AuthRefreshTokenTypes = {
  __typename?: 'authRefreshTokenTypes';
  comment?: Maybe<Scalars['String']['output']>;
  /** An array relationship */
  refreshTokens: Array<AuthRefreshTokens>;
  /** An aggregate relationship */
  refreshTokens_aggregate: AuthRefreshTokens_Aggregate;
  value: Scalars['String']['output'];
};


/** columns and relationships of "auth.refresh_token_types" */
export type AuthRefreshTokenTypesRefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


/** columns and relationships of "auth.refresh_token_types" */
export type AuthRefreshTokenTypesRefreshTokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};

/** aggregated selection of "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_Aggregate = {
  __typename?: 'authRefreshTokenTypes_aggregate';
  aggregate?: Maybe<AuthRefreshTokenTypes_Aggregate_Fields>;
  nodes: Array<AuthRefreshTokenTypes>;
};

/** aggregate fields of "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_Aggregate_Fields = {
  __typename?: 'authRefreshTokenTypes_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthRefreshTokenTypes_Max_Fields>;
  min?: Maybe<AuthRefreshTokenTypes_Min_Fields>;
};


/** aggregate fields of "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthRefreshTokenTypes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "auth.refresh_token_types". All fields are combined with a logical 'AND'. */
export type AuthRefreshTokenTypes_Bool_Exp = {
  _and?: InputMaybe<Array<AuthRefreshTokenTypes_Bool_Exp>>;
  _not?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
  _or?: InputMaybe<Array<AuthRefreshTokenTypes_Bool_Exp>>;
  comment?: InputMaybe<String_Comparison_Exp>;
  refreshTokens?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
  refreshTokens_aggregate?: InputMaybe<AuthRefreshTokens_Aggregate_Bool_Exp>;
  value?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.refresh_token_types" */
export enum AuthRefreshTokenTypes_Constraint {
  /** unique or primary key constraint on columns "value" */
  RefreshTokenTypesPkey = 'refresh_token_types_pkey'
}

/** input type for inserting data into table "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_Insert_Input = {
  comment?: InputMaybe<Scalars['String']['input']>;
  refreshTokens?: InputMaybe<AuthRefreshTokens_Arr_Rel_Insert_Input>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type AuthRefreshTokenTypes_Max_Fields = {
  __typename?: 'authRefreshTokenTypes_max_fields';
  comment?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type AuthRefreshTokenTypes_Min_Fields = {
  __typename?: 'authRefreshTokenTypes_min_fields';
  comment?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_Mutation_Response = {
  __typename?: 'authRefreshTokenTypes_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthRefreshTokenTypes>;
};

/** on_conflict condition type for table "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_On_Conflict = {
  constraint: AuthRefreshTokenTypes_Constraint;
  update_columns?: Array<AuthRefreshTokenTypes_Update_Column>;
  where?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.refresh_token_types". */
export type AuthRefreshTokenTypes_Order_By = {
  comment?: InputMaybe<Order_By>;
  refreshTokens_aggregate?: InputMaybe<AuthRefreshTokens_Aggregate_Order_By>;
  value?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.refresh_token_types */
export type AuthRefreshTokenTypes_Pk_Columns_Input = {
  value: Scalars['String']['input'];
};

/** select columns of table "auth.refresh_token_types" */
export enum AuthRefreshTokenTypes_Select_Column {
  /** column name */
  Comment = 'comment',
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "auth.refresh_token_types" */
export type AuthRefreshTokenTypes_Set_Input = {
  comment?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "authRefreshTokenTypes" */
export type AuthRefreshTokenTypes_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthRefreshTokenTypes_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthRefreshTokenTypes_Stream_Cursor_Value_Input = {
  comment?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "auth.refresh_token_types" */
export enum AuthRefreshTokenTypes_Update_Column {
  /** column name */
  Comment = 'comment',
  /** column name */
  Value = 'value'
}

export type AuthRefreshTokenTypes_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthRefreshTokenTypes_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthRefreshTokenTypes_Bool_Exp;
};

/** User refresh tokens. Hasura auth uses them to rotate new access tokens as long as the refresh token is not expired. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRefreshTokens = {
  __typename?: 'authRefreshTokens';
  createdAt: Scalars['timestamptz']['output'];
  expiresAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  metadata?: Maybe<Scalars['jsonb']['output']>;
  refreshTokenHash?: Maybe<Scalars['String']['output']>;
  type: Scalars['String']['output'];
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};


/** User refresh tokens. Hasura auth uses them to rotate new access tokens as long as the refresh token is not expired. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRefreshTokensMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "auth.refresh_tokens" */
export type AuthRefreshTokens_Aggregate = {
  __typename?: 'authRefreshTokens_aggregate';
  aggregate?: Maybe<AuthRefreshTokens_Aggregate_Fields>;
  nodes: Array<AuthRefreshTokens>;
};

export type AuthRefreshTokens_Aggregate_Bool_Exp = {
  count?: InputMaybe<AuthRefreshTokens_Aggregate_Bool_Exp_Count>;
};

export type AuthRefreshTokens_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.refresh_tokens" */
export type AuthRefreshTokens_Aggregate_Fields = {
  __typename?: 'authRefreshTokens_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthRefreshTokens_Max_Fields>;
  min?: Maybe<AuthRefreshTokens_Min_Fields>;
};


/** aggregate fields of "auth.refresh_tokens" */
export type AuthRefreshTokens_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.refresh_tokens" */
export type AuthRefreshTokens_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthRefreshTokens_Max_Order_By>;
  min?: InputMaybe<AuthRefreshTokens_Min_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type AuthRefreshTokens_Append_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "auth.refresh_tokens" */
export type AuthRefreshTokens_Arr_Rel_Insert_Input = {
  data: Array<AuthRefreshTokens_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthRefreshTokens_On_Conflict>;
};

/** Boolean expression to filter rows from the table "auth.refresh_tokens". All fields are combined with a logical 'AND'. */
export type AuthRefreshTokens_Bool_Exp = {
  _and?: InputMaybe<Array<AuthRefreshTokens_Bool_Exp>>;
  _not?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
  _or?: InputMaybe<Array<AuthRefreshTokens_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  expiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  refreshTokenHash?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.refresh_tokens" */
export enum AuthRefreshTokens_Constraint {
  /** unique or primary key constraint on columns "id" */
  RefreshTokensPkey = 'refresh_tokens_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type AuthRefreshTokens_Delete_At_Path_Input = {
  metadata?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type AuthRefreshTokens_Delete_Elem_Input = {
  metadata?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type AuthRefreshTokens_Delete_Key_Input = {
  metadata?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "auth.refresh_tokens" */
export type AuthRefreshTokens_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  refreshTokenHash?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthRefreshTokens_Max_Fields = {
  __typename?: 'authRefreshTokens_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  refreshTokenHash?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.refresh_tokens" */
export type AuthRefreshTokens_Max_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  refreshTokenHash?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthRefreshTokens_Min_Fields = {
  __typename?: 'authRefreshTokens_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  refreshTokenHash?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.refresh_tokens" */
export type AuthRefreshTokens_Min_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  refreshTokenHash?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.refresh_tokens" */
export type AuthRefreshTokens_Mutation_Response = {
  __typename?: 'authRefreshTokens_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthRefreshTokens>;
};

/** on_conflict condition type for table "auth.refresh_tokens" */
export type AuthRefreshTokens_On_Conflict = {
  constraint: AuthRefreshTokens_Constraint;
  update_columns?: Array<AuthRefreshTokens_Update_Column>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.refresh_tokens". */
export type AuthRefreshTokens_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  refreshTokenHash?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.refresh_tokens */
export type AuthRefreshTokens_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type AuthRefreshTokens_Prepend_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "auth.refresh_tokens" */
export enum AuthRefreshTokens_Select_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  RefreshTokenHash = 'refreshTokenHash',
  /** column name */
  Type = 'type',
  /** column name */
  UserId = 'userId'
}

/** input type for updating data in table "auth.refresh_tokens" */
export type AuthRefreshTokens_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  refreshTokenHash?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "authRefreshTokens" */
export type AuthRefreshTokens_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthRefreshTokens_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthRefreshTokens_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  refreshTokenHash?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.refresh_tokens" */
export enum AuthRefreshTokens_Update_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  Id = 'id',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  RefreshTokenHash = 'refreshTokenHash',
  /** column name */
  Type = 'type',
  /** column name */
  UserId = 'userId'
}

export type AuthRefreshTokens_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<AuthRefreshTokens_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<AuthRefreshTokens_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<AuthRefreshTokens_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<AuthRefreshTokens_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<AuthRefreshTokens_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthRefreshTokens_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthRefreshTokens_Bool_Exp;
};

/** Persistent Hasura roles for users. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRoles = {
  __typename?: 'authRoles';
  role: Scalars['String']['output'];
  /** An array relationship */
  userRoles: Array<AuthUserRoles>;
  /** An aggregate relationship */
  userRoles_aggregate: AuthUserRoles_Aggregate;
  /** An array relationship */
  usersByDefaultRole: Array<Users>;
  /** An aggregate relationship */
  usersByDefaultRole_aggregate: Users_Aggregate;
};


/** Persistent Hasura roles for users. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRolesUserRolesArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


/** Persistent Hasura roles for users. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRolesUserRoles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


/** Persistent Hasura roles for users. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRolesUsersByDefaultRoleArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


/** Persistent Hasura roles for users. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthRolesUsersByDefaultRole_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};

/** aggregated selection of "auth.roles" */
export type AuthRoles_Aggregate = {
  __typename?: 'authRoles_aggregate';
  aggregate?: Maybe<AuthRoles_Aggregate_Fields>;
  nodes: Array<AuthRoles>;
};

/** aggregate fields of "auth.roles" */
export type AuthRoles_Aggregate_Fields = {
  __typename?: 'authRoles_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthRoles_Max_Fields>;
  min?: Maybe<AuthRoles_Min_Fields>;
};


/** aggregate fields of "auth.roles" */
export type AuthRoles_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthRoles_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "auth.roles". All fields are combined with a logical 'AND'. */
export type AuthRoles_Bool_Exp = {
  _and?: InputMaybe<Array<AuthRoles_Bool_Exp>>;
  _not?: InputMaybe<AuthRoles_Bool_Exp>;
  _or?: InputMaybe<Array<AuthRoles_Bool_Exp>>;
  role?: InputMaybe<String_Comparison_Exp>;
  userRoles?: InputMaybe<AuthUserRoles_Bool_Exp>;
  userRoles_aggregate?: InputMaybe<AuthUserRoles_Aggregate_Bool_Exp>;
  usersByDefaultRole?: InputMaybe<Users_Bool_Exp>;
  usersByDefaultRole_aggregate?: InputMaybe<Users_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "auth.roles" */
export enum AuthRoles_Constraint {
  /** unique or primary key constraint on columns "role" */
  RolesPkey = 'roles_pkey'
}

/** input type for inserting data into table "auth.roles" */
export type AuthRoles_Insert_Input = {
  role?: InputMaybe<Scalars['String']['input']>;
  userRoles?: InputMaybe<AuthUserRoles_Arr_Rel_Insert_Input>;
  usersByDefaultRole?: InputMaybe<Users_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type AuthRoles_Max_Fields = {
  __typename?: 'authRoles_max_fields';
  role?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type AuthRoles_Min_Fields = {
  __typename?: 'authRoles_min_fields';
  role?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "auth.roles" */
export type AuthRoles_Mutation_Response = {
  __typename?: 'authRoles_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthRoles>;
};

/** input type for inserting object relation for remote table "auth.roles" */
export type AuthRoles_Obj_Rel_Insert_Input = {
  data: AuthRoles_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthRoles_On_Conflict>;
};

/** on_conflict condition type for table "auth.roles" */
export type AuthRoles_On_Conflict = {
  constraint: AuthRoles_Constraint;
  update_columns?: Array<AuthRoles_Update_Column>;
  where?: InputMaybe<AuthRoles_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.roles". */
export type AuthRoles_Order_By = {
  role?: InputMaybe<Order_By>;
  userRoles_aggregate?: InputMaybe<AuthUserRoles_Aggregate_Order_By>;
  usersByDefaultRole_aggregate?: InputMaybe<Users_Aggregate_Order_By>;
};

/** primary key columns input for table: auth.roles */
export type AuthRoles_Pk_Columns_Input = {
  role: Scalars['String']['input'];
};

/** select columns of table "auth.roles" */
export enum AuthRoles_Select_Column {
  /** column name */
  Role = 'role'
}

/** input type for updating data in table "auth.roles" */
export type AuthRoles_Set_Input = {
  role?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "authRoles" */
export type AuthRoles_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthRoles_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthRoles_Stream_Cursor_Value_Input = {
  role?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "auth.roles" */
export enum AuthRoles_Update_Column {
  /** column name */
  Role = 'role'
}

export type AuthRoles_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthRoles_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthRoles_Bool_Exp;
};

/** Active providers for a given user. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthUserProviders = {
  __typename?: 'authUserProviders';
  accessToken: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  /** An object relationship */
  provider: AuthProviders;
  providerId: Scalars['String']['output'];
  providerUserId: Scalars['String']['output'];
  refreshToken?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};

/** aggregated selection of "auth.user_providers" */
export type AuthUserProviders_Aggregate = {
  __typename?: 'authUserProviders_aggregate';
  aggregate?: Maybe<AuthUserProviders_Aggregate_Fields>;
  nodes: Array<AuthUserProviders>;
};

export type AuthUserProviders_Aggregate_Bool_Exp = {
  count?: InputMaybe<AuthUserProviders_Aggregate_Bool_Exp_Count>;
};

export type AuthUserProviders_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthUserProviders_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.user_providers" */
export type AuthUserProviders_Aggregate_Fields = {
  __typename?: 'authUserProviders_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthUserProviders_Max_Fields>;
  min?: Maybe<AuthUserProviders_Min_Fields>;
};


/** aggregate fields of "auth.user_providers" */
export type AuthUserProviders_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.user_providers" */
export type AuthUserProviders_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthUserProviders_Max_Order_By>;
  min?: InputMaybe<AuthUserProviders_Min_Order_By>;
};

/** input type for inserting array relation for remote table "auth.user_providers" */
export type AuthUserProviders_Arr_Rel_Insert_Input = {
  data: Array<AuthUserProviders_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthUserProviders_On_Conflict>;
};

/** Boolean expression to filter rows from the table "auth.user_providers". All fields are combined with a logical 'AND'. */
export type AuthUserProviders_Bool_Exp = {
  _and?: InputMaybe<Array<AuthUserProviders_Bool_Exp>>;
  _not?: InputMaybe<AuthUserProviders_Bool_Exp>;
  _or?: InputMaybe<Array<AuthUserProviders_Bool_Exp>>;
  accessToken?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  provider?: InputMaybe<AuthProviders_Bool_Exp>;
  providerId?: InputMaybe<String_Comparison_Exp>;
  providerUserId?: InputMaybe<String_Comparison_Exp>;
  refreshToken?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.user_providers" */
export enum AuthUserProviders_Constraint {
  /** unique or primary key constraint on columns "id" */
  UserProvidersPkey = 'user_providers_pkey',
  /** unique or primary key constraint on columns "provider_user_id", "provider_id" */
  UserProvidersProviderIdProviderUserIdKey = 'user_providers_provider_id_provider_user_id_key'
}

/** input type for inserting data into table "auth.user_providers" */
export type AuthUserProviders_Insert_Input = {
  accessToken?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  provider?: InputMaybe<AuthProviders_Obj_Rel_Insert_Input>;
  providerId?: InputMaybe<Scalars['String']['input']>;
  providerUserId?: InputMaybe<Scalars['String']['input']>;
  refreshToken?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthUserProviders_Max_Fields = {
  __typename?: 'authUserProviders_max_fields';
  accessToken?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  providerId?: Maybe<Scalars['String']['output']>;
  providerUserId?: Maybe<Scalars['String']['output']>;
  refreshToken?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.user_providers" */
export type AuthUserProviders_Max_Order_By = {
  accessToken?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  providerId?: InputMaybe<Order_By>;
  providerUserId?: InputMaybe<Order_By>;
  refreshToken?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthUserProviders_Min_Fields = {
  __typename?: 'authUserProviders_min_fields';
  accessToken?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  providerId?: Maybe<Scalars['String']['output']>;
  providerUserId?: Maybe<Scalars['String']['output']>;
  refreshToken?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.user_providers" */
export type AuthUserProviders_Min_Order_By = {
  accessToken?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  providerId?: InputMaybe<Order_By>;
  providerUserId?: InputMaybe<Order_By>;
  refreshToken?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.user_providers" */
export type AuthUserProviders_Mutation_Response = {
  __typename?: 'authUserProviders_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthUserProviders>;
};

/** on_conflict condition type for table "auth.user_providers" */
export type AuthUserProviders_On_Conflict = {
  constraint: AuthUserProviders_Constraint;
  update_columns?: Array<AuthUserProviders_Update_Column>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.user_providers". */
export type AuthUserProviders_Order_By = {
  accessToken?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  provider?: InputMaybe<AuthProviders_Order_By>;
  providerId?: InputMaybe<Order_By>;
  providerUserId?: InputMaybe<Order_By>;
  refreshToken?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.user_providers */
export type AuthUserProviders_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.user_providers" */
export enum AuthUserProviders_Select_Column {
  /** column name */
  AccessToken = 'accessToken',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Id = 'id',
  /** column name */
  ProviderId = 'providerId',
  /** column name */
  ProviderUserId = 'providerUserId',
  /** column name */
  RefreshToken = 'refreshToken',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userId'
}

/** input type for updating data in table "auth.user_providers" */
export type AuthUserProviders_Set_Input = {
  accessToken?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  providerId?: InputMaybe<Scalars['String']['input']>;
  providerUserId?: InputMaybe<Scalars['String']['input']>;
  refreshToken?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "authUserProviders" */
export type AuthUserProviders_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthUserProviders_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthUserProviders_Stream_Cursor_Value_Input = {
  accessToken?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  providerId?: InputMaybe<Scalars['String']['input']>;
  providerUserId?: InputMaybe<Scalars['String']['input']>;
  refreshToken?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.user_providers" */
export enum AuthUserProviders_Update_Column {
  /** column name */
  AccessToken = 'accessToken',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Id = 'id',
  /** column name */
  ProviderId = 'providerId',
  /** column name */
  ProviderUserId = 'providerUserId',
  /** column name */
  RefreshToken = 'refreshToken',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userId'
}

export type AuthUserProviders_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthUserProviders_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthUserProviders_Bool_Exp;
};

/** Roles of users. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthUserRoles = {
  __typename?: 'authUserRoles';
  createdAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  role: Scalars['String']['output'];
  /** An object relationship */
  roleByRole: AuthRoles;
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};

/** aggregated selection of "auth.user_roles" */
export type AuthUserRoles_Aggregate = {
  __typename?: 'authUserRoles_aggregate';
  aggregate?: Maybe<AuthUserRoles_Aggregate_Fields>;
  nodes: Array<AuthUserRoles>;
};

export type AuthUserRoles_Aggregate_Bool_Exp = {
  count?: InputMaybe<AuthUserRoles_Aggregate_Bool_Exp_Count>;
};

export type AuthUserRoles_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthUserRoles_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.user_roles" */
export type AuthUserRoles_Aggregate_Fields = {
  __typename?: 'authUserRoles_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<AuthUserRoles_Max_Fields>;
  min?: Maybe<AuthUserRoles_Min_Fields>;
};


/** aggregate fields of "auth.user_roles" */
export type AuthUserRoles_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.user_roles" */
export type AuthUserRoles_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthUserRoles_Max_Order_By>;
  min?: InputMaybe<AuthUserRoles_Min_Order_By>;
};

/** input type for inserting array relation for remote table "auth.user_roles" */
export type AuthUserRoles_Arr_Rel_Insert_Input = {
  data: Array<AuthUserRoles_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthUserRoles_On_Conflict>;
};

/** Boolean expression to filter rows from the table "auth.user_roles". All fields are combined with a logical 'AND'. */
export type AuthUserRoles_Bool_Exp = {
  _and?: InputMaybe<Array<AuthUserRoles_Bool_Exp>>;
  _not?: InputMaybe<AuthUserRoles_Bool_Exp>;
  _or?: InputMaybe<Array<AuthUserRoles_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  role?: InputMaybe<String_Comparison_Exp>;
  roleByRole?: InputMaybe<AuthRoles_Bool_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.user_roles" */
export enum AuthUserRoles_Constraint {
  /** unique or primary key constraint on columns "id" */
  UserRolesPkey = 'user_roles_pkey',
  /** unique or primary key constraint on columns "user_id", "role" */
  UserRolesUserIdRoleKey = 'user_roles_user_id_role_key'
}

/** input type for inserting data into table "auth.user_roles" */
export type AuthUserRoles_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
  roleByRole?: InputMaybe<AuthRoles_Obj_Rel_Insert_Input>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthUserRoles_Max_Fields = {
  __typename?: 'authUserRoles_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  role?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.user_roles" */
export type AuthUserRoles_Max_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthUserRoles_Min_Fields = {
  __typename?: 'authUserRoles_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  role?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.user_roles" */
export type AuthUserRoles_Min_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.user_roles" */
export type AuthUserRoles_Mutation_Response = {
  __typename?: 'authUserRoles_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthUserRoles>;
};

/** on_conflict condition type for table "auth.user_roles" */
export type AuthUserRoles_On_Conflict = {
  constraint: AuthUserRoles_Constraint;
  update_columns?: Array<AuthUserRoles_Update_Column>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.user_roles". */
export type AuthUserRoles_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  roleByRole?: InputMaybe<AuthRoles_Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.user_roles */
export type AuthUserRoles_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.user_roles" */
export enum AuthUserRoles_Select_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Id = 'id',
  /** column name */
  Role = 'role',
  /** column name */
  UserId = 'userId'
}

/** input type for updating data in table "auth.user_roles" */
export type AuthUserRoles_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "authUserRoles" */
export type AuthUserRoles_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthUserRoles_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthUserRoles_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.user_roles" */
export enum AuthUserRoles_Update_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Id = 'id',
  /** column name */
  Role = 'role',
  /** column name */
  UserId = 'userId'
}

export type AuthUserRoles_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthUserRoles_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthUserRoles_Bool_Exp;
};

/** User webauthn security keys. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type AuthUserSecurityKeys = {
  __typename?: 'authUserSecurityKeys';
  counter: Scalars['bigint']['output'];
  credentialId: Scalars['String']['output'];
  credentialPublicKey?: Maybe<Scalars['bytea']['output']>;
  id: Scalars['uuid']['output'];
  nickname?: Maybe<Scalars['String']['output']>;
  transports: Scalars['String']['output'];
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};

/** aggregated selection of "auth.user_security_keys" */
export type AuthUserSecurityKeys_Aggregate = {
  __typename?: 'authUserSecurityKeys_aggregate';
  aggregate?: Maybe<AuthUserSecurityKeys_Aggregate_Fields>;
  nodes: Array<AuthUserSecurityKeys>;
};

export type AuthUserSecurityKeys_Aggregate_Bool_Exp = {
  count?: InputMaybe<AuthUserSecurityKeys_Aggregate_Bool_Exp_Count>;
};

export type AuthUserSecurityKeys_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.user_security_keys" */
export type AuthUserSecurityKeys_Aggregate_Fields = {
  __typename?: 'authUserSecurityKeys_aggregate_fields';
  avg?: Maybe<AuthUserSecurityKeys_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<AuthUserSecurityKeys_Max_Fields>;
  min?: Maybe<AuthUserSecurityKeys_Min_Fields>;
  stddev?: Maybe<AuthUserSecurityKeys_Stddev_Fields>;
  stddev_pop?: Maybe<AuthUserSecurityKeys_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<AuthUserSecurityKeys_Stddev_Samp_Fields>;
  sum?: Maybe<AuthUserSecurityKeys_Sum_Fields>;
  var_pop?: Maybe<AuthUserSecurityKeys_Var_Pop_Fields>;
  var_samp?: Maybe<AuthUserSecurityKeys_Var_Samp_Fields>;
  variance?: Maybe<AuthUserSecurityKeys_Variance_Fields>;
};


/** aggregate fields of "auth.user_security_keys" */
export type AuthUserSecurityKeys_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Aggregate_Order_By = {
  avg?: InputMaybe<AuthUserSecurityKeys_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<AuthUserSecurityKeys_Max_Order_By>;
  min?: InputMaybe<AuthUserSecurityKeys_Min_Order_By>;
  stddev?: InputMaybe<AuthUserSecurityKeys_Stddev_Order_By>;
  stddev_pop?: InputMaybe<AuthUserSecurityKeys_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<AuthUserSecurityKeys_Stddev_Samp_Order_By>;
  sum?: InputMaybe<AuthUserSecurityKeys_Sum_Order_By>;
  var_pop?: InputMaybe<AuthUserSecurityKeys_Var_Pop_Order_By>;
  var_samp?: InputMaybe<AuthUserSecurityKeys_Var_Samp_Order_By>;
  variance?: InputMaybe<AuthUserSecurityKeys_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Arr_Rel_Insert_Input = {
  data: Array<AuthUserSecurityKeys_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<AuthUserSecurityKeys_On_Conflict>;
};

/** aggregate avg on columns */
export type AuthUserSecurityKeys_Avg_Fields = {
  __typename?: 'authUserSecurityKeys_avg_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Avg_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "auth.user_security_keys". All fields are combined with a logical 'AND'. */
export type AuthUserSecurityKeys_Bool_Exp = {
  _and?: InputMaybe<Array<AuthUserSecurityKeys_Bool_Exp>>;
  _not?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
  _or?: InputMaybe<Array<AuthUserSecurityKeys_Bool_Exp>>;
  counter?: InputMaybe<Bigint_Comparison_Exp>;
  credentialId?: InputMaybe<String_Comparison_Exp>;
  credentialPublicKey?: InputMaybe<Bytea_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  nickname?: InputMaybe<String_Comparison_Exp>;
  transports?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.user_security_keys" */
export enum AuthUserSecurityKeys_Constraint {
  /** unique or primary key constraint on columns "credential_id" */
  UserSecurityKeyCredentialIdKey = 'user_security_key_credential_id_key',
  /** unique or primary key constraint on columns "id" */
  UserSecurityKeysPkey = 'user_security_keys_pkey'
}

/** input type for incrementing numeric columns in table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Inc_Input = {
  counter?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Insert_Input = {
  counter?: InputMaybe<Scalars['bigint']['input']>;
  credentialId?: InputMaybe<Scalars['String']['input']>;
  credentialPublicKey?: InputMaybe<Scalars['bytea']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  nickname?: InputMaybe<Scalars['String']['input']>;
  transports?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type AuthUserSecurityKeys_Max_Fields = {
  __typename?: 'authUserSecurityKeys_max_fields';
  counter?: Maybe<Scalars['bigint']['output']>;
  credentialId?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  nickname?: Maybe<Scalars['String']['output']>;
  transports?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Max_Order_By = {
  counter?: InputMaybe<Order_By>;
  credentialId?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  nickname?: InputMaybe<Order_By>;
  transports?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type AuthUserSecurityKeys_Min_Fields = {
  __typename?: 'authUserSecurityKeys_min_fields';
  counter?: Maybe<Scalars['bigint']['output']>;
  credentialId?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  nickname?: Maybe<Scalars['String']['output']>;
  transports?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Min_Order_By = {
  counter?: InputMaybe<Order_By>;
  credentialId?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  nickname?: InputMaybe<Order_By>;
  transports?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Mutation_Response = {
  __typename?: 'authUserSecurityKeys_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<AuthUserSecurityKeys>;
};

/** on_conflict condition type for table "auth.user_security_keys" */
export type AuthUserSecurityKeys_On_Conflict = {
  constraint: AuthUserSecurityKeys_Constraint;
  update_columns?: Array<AuthUserSecurityKeys_Update_Column>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.user_security_keys". */
export type AuthUserSecurityKeys_Order_By = {
  counter?: InputMaybe<Order_By>;
  credentialId?: InputMaybe<Order_By>;
  credentialPublicKey?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  nickname?: InputMaybe<Order_By>;
  transports?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.user_security_keys */
export type AuthUserSecurityKeys_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.user_security_keys" */
export enum AuthUserSecurityKeys_Select_Column {
  /** column name */
  Counter = 'counter',
  /** column name */
  CredentialId = 'credentialId',
  /** column name */
  CredentialPublicKey = 'credentialPublicKey',
  /** column name */
  Id = 'id',
  /** column name */
  Nickname = 'nickname',
  /** column name */
  Transports = 'transports',
  /** column name */
  UserId = 'userId'
}

/** input type for updating data in table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Set_Input = {
  counter?: InputMaybe<Scalars['bigint']['input']>;
  credentialId?: InputMaybe<Scalars['String']['input']>;
  credentialPublicKey?: InputMaybe<Scalars['bytea']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  nickname?: InputMaybe<Scalars['String']['input']>;
  transports?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate stddev on columns */
export type AuthUserSecurityKeys_Stddev_Fields = {
  __typename?: 'authUserSecurityKeys_stddev_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Stddev_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type AuthUserSecurityKeys_Stddev_Pop_Fields = {
  __typename?: 'authUserSecurityKeys_stddev_pop_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Stddev_Pop_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type AuthUserSecurityKeys_Stddev_Samp_Fields = {
  __typename?: 'authUserSecurityKeys_stddev_samp_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Stddev_Samp_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "authUserSecurityKeys" */
export type AuthUserSecurityKeys_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: AuthUserSecurityKeys_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type AuthUserSecurityKeys_Stream_Cursor_Value_Input = {
  counter?: InputMaybe<Scalars['bigint']['input']>;
  credentialId?: InputMaybe<Scalars['String']['input']>;
  credentialPublicKey?: InputMaybe<Scalars['bytea']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  nickname?: InputMaybe<Scalars['String']['input']>;
  transports?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate sum on columns */
export type AuthUserSecurityKeys_Sum_Fields = {
  __typename?: 'authUserSecurityKeys_sum_fields';
  counter?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Sum_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** update columns of table "auth.user_security_keys" */
export enum AuthUserSecurityKeys_Update_Column {
  /** column name */
  Counter = 'counter',
  /** column name */
  CredentialId = 'credentialId',
  /** column name */
  CredentialPublicKey = 'credentialPublicKey',
  /** column name */
  Id = 'id',
  /** column name */
  Nickname = 'nickname',
  /** column name */
  Transports = 'transports',
  /** column name */
  UserId = 'userId'
}

export type AuthUserSecurityKeys_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<AuthUserSecurityKeys_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<AuthUserSecurityKeys_Set_Input>;
  /** filter the rows which have to be updated */
  where: AuthUserSecurityKeys_Bool_Exp;
};

/** aggregate var_pop on columns */
export type AuthUserSecurityKeys_Var_Pop_Fields = {
  __typename?: 'authUserSecurityKeys_var_pop_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Var_Pop_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type AuthUserSecurityKeys_Var_Samp_Fields = {
  __typename?: 'authUserSecurityKeys_var_samp_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Var_Samp_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type AuthUserSecurityKeys_Variance_Fields = {
  __typename?: 'authUserSecurityKeys_variance_fields';
  counter?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "auth.user_security_keys" */
export type AuthUserSecurityKeys_Variance_Order_By = {
  counter?: InputMaybe<Order_By>;
};

/** columns and relationships of "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes = {
  __typename?: 'auth_pkce_authorization_codes';
  code_challenge: Scalars['String']['output'];
  code_hash: Scalars['String']['output'];
  created_at: Scalars['timestamptz']['output'];
  expires_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  redirect_to?: Maybe<Scalars['String']['output']>;
  user_id: Scalars['uuid']['output'];
};

/** aggregated selection of "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Aggregate = {
  __typename?: 'auth_pkce_authorization_codes_aggregate';
  aggregate?: Maybe<Auth_Pkce_Authorization_Codes_Aggregate_Fields>;
  nodes: Array<Auth_Pkce_Authorization_Codes>;
};

/** aggregate fields of "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Aggregate_Fields = {
  __typename?: 'auth_pkce_authorization_codes_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Auth_Pkce_Authorization_Codes_Max_Fields>;
  min?: Maybe<Auth_Pkce_Authorization_Codes_Min_Fields>;
};


/** aggregate fields of "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "auth.pkce_authorization_codes". All fields are combined with a logical 'AND'. */
export type Auth_Pkce_Authorization_Codes_Bool_Exp = {
  _and?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Bool_Exp>>;
  _not?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
  _or?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Bool_Exp>>;
  code_challenge?: InputMaybe<String_Comparison_Exp>;
  code_hash?: InputMaybe<String_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  expires_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  redirect_to?: InputMaybe<String_Comparison_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth.pkce_authorization_codes" */
export enum Auth_Pkce_Authorization_Codes_Constraint {
  /** unique or primary key constraint on columns "code_hash" */
  PkceAuthorizationCodesCodeHashKey = 'pkce_authorization_codes_code_hash_key',
  /** unique or primary key constraint on columns "id" */
  PkceAuthorizationCodesPkey = 'pkce_authorization_codes_pkey'
}

/** input type for inserting data into table "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Insert_Input = {
  code_challenge?: InputMaybe<Scalars['String']['input']>;
  code_hash?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  expires_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  redirect_to?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Auth_Pkce_Authorization_Codes_Max_Fields = {
  __typename?: 'auth_pkce_authorization_codes_max_fields';
  code_challenge?: Maybe<Scalars['String']['output']>;
  code_hash?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  expires_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  redirect_to?: Maybe<Scalars['String']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type Auth_Pkce_Authorization_Codes_Min_Fields = {
  __typename?: 'auth_pkce_authorization_codes_min_fields';
  code_challenge?: Maybe<Scalars['String']['output']>;
  code_hash?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  expires_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  redirect_to?: Maybe<Scalars['String']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Mutation_Response = {
  __typename?: 'auth_pkce_authorization_codes_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Auth_Pkce_Authorization_Codes>;
};

/** on_conflict condition type for table "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_On_Conflict = {
  constraint: Auth_Pkce_Authorization_Codes_Constraint;
  update_columns?: Array<Auth_Pkce_Authorization_Codes_Update_Column>;
  where?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.pkce_authorization_codes". */
export type Auth_Pkce_Authorization_Codes_Order_By = {
  code_challenge?: InputMaybe<Order_By>;
  code_hash?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  expires_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  redirect_to?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth.pkce_authorization_codes */
export type Auth_Pkce_Authorization_Codes_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "auth.pkce_authorization_codes" */
export enum Auth_Pkce_Authorization_Codes_Select_Column {
  /** column name */
  CodeChallenge = 'code_challenge',
  /** column name */
  CodeHash = 'code_hash',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExpiresAt = 'expires_at',
  /** column name */
  Id = 'id',
  /** column name */
  RedirectTo = 'redirect_to',
  /** column name */
  UserId = 'user_id'
}

/** input type for updating data in table "auth.pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Set_Input = {
  code_challenge?: InputMaybe<Scalars['String']['input']>;
  code_hash?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  expires_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  redirect_to?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "auth_pkce_authorization_codes" */
export type Auth_Pkce_Authorization_Codes_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Auth_Pkce_Authorization_Codes_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Auth_Pkce_Authorization_Codes_Stream_Cursor_Value_Input = {
  code_challenge?: InputMaybe<Scalars['String']['input']>;
  code_hash?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  expires_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  redirect_to?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "auth.pkce_authorization_codes" */
export enum Auth_Pkce_Authorization_Codes_Update_Column {
  /** column name */
  CodeChallenge = 'code_challenge',
  /** column name */
  CodeHash = 'code_hash',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExpiresAt = 'expires_at',
  /** column name */
  Id = 'id',
  /** column name */
  RedirectTo = 'redirect_to',
  /** column name */
  UserId = 'user_id'
}

export type Auth_Pkce_Authorization_Codes_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Auth_Pkce_Authorization_Codes_Set_Input>;
  /** filter the rows which have to be updated */
  where: Auth_Pkce_Authorization_Codes_Bool_Exp;
};

/** Boolean expression to compare columns of type "bigint". All fields are combined with logical 'AND'. */
export type Bigint_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['bigint']['input']>;
  _gt?: InputMaybe<Scalars['bigint']['input']>;
  _gte?: InputMaybe<Scalars['bigint']['input']>;
  _in?: InputMaybe<Array<Scalars['bigint']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['bigint']['input']>;
  _lte?: InputMaybe<Scalars['bigint']['input']>;
  _neq?: InputMaybe<Scalars['bigint']['input']>;
  _nin?: InputMaybe<Array<Scalars['bigint']['input']>>;
};

/** columns and relationships of "storage.buckets" */
export type Buckets = {
  __typename?: 'buckets';
  cacheControl?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  downloadExpiration: Scalars['Int']['output'];
  /** An array relationship */
  files: Array<Files>;
  /** An aggregate relationship */
  files_aggregate: Files_Aggregate;
  id: Scalars['String']['output'];
  maxUploadFileSize: Scalars['Int']['output'];
  minUploadFileSize: Scalars['Int']['output'];
  presignedUrlsEnabled: Scalars['Boolean']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};


/** columns and relationships of "storage.buckets" */
export type BucketsFilesArgs = {
  distinct_on?: InputMaybe<Array<Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Files_Order_By>>;
  where?: InputMaybe<Files_Bool_Exp>;
};


/** columns and relationships of "storage.buckets" */
export type BucketsFiles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Files_Order_By>>;
  where?: InputMaybe<Files_Bool_Exp>;
};

/** aggregated selection of "storage.buckets" */
export type Buckets_Aggregate = {
  __typename?: 'buckets_aggregate';
  aggregate?: Maybe<Buckets_Aggregate_Fields>;
  nodes: Array<Buckets>;
};

/** aggregate fields of "storage.buckets" */
export type Buckets_Aggregate_Fields = {
  __typename?: 'buckets_aggregate_fields';
  avg?: Maybe<Buckets_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Buckets_Max_Fields>;
  min?: Maybe<Buckets_Min_Fields>;
  stddev?: Maybe<Buckets_Stddev_Fields>;
  stddev_pop?: Maybe<Buckets_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Buckets_Stddev_Samp_Fields>;
  sum?: Maybe<Buckets_Sum_Fields>;
  var_pop?: Maybe<Buckets_Var_Pop_Fields>;
  var_samp?: Maybe<Buckets_Var_Samp_Fields>;
  variance?: Maybe<Buckets_Variance_Fields>;
};


/** aggregate fields of "storage.buckets" */
export type Buckets_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Buckets_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Buckets_Avg_Fields = {
  __typename?: 'buckets_avg_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "storage.buckets". All fields are combined with a logical 'AND'. */
export type Buckets_Bool_Exp = {
  _and?: InputMaybe<Array<Buckets_Bool_Exp>>;
  _not?: InputMaybe<Buckets_Bool_Exp>;
  _or?: InputMaybe<Array<Buckets_Bool_Exp>>;
  cacheControl?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  downloadExpiration?: InputMaybe<Int_Comparison_Exp>;
  files?: InputMaybe<Files_Bool_Exp>;
  files_aggregate?: InputMaybe<Files_Aggregate_Bool_Exp>;
  id?: InputMaybe<String_Comparison_Exp>;
  maxUploadFileSize?: InputMaybe<Int_Comparison_Exp>;
  minUploadFileSize?: InputMaybe<Int_Comparison_Exp>;
  presignedUrlsEnabled?: InputMaybe<Boolean_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "storage.buckets" */
export enum Buckets_Constraint {
  /** unique or primary key constraint on columns "id" */
  BucketsPkey = 'buckets_pkey'
}

/** input type for incrementing numeric columns in table "storage.buckets" */
export type Buckets_Inc_Input = {
  downloadExpiration?: InputMaybe<Scalars['Int']['input']>;
  maxUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  minUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "storage.buckets" */
export type Buckets_Insert_Input = {
  cacheControl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  downloadExpiration?: InputMaybe<Scalars['Int']['input']>;
  files?: InputMaybe<Files_Arr_Rel_Insert_Input>;
  id?: InputMaybe<Scalars['String']['input']>;
  maxUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  minUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  presignedUrlsEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Buckets_Max_Fields = {
  __typename?: 'buckets_max_fields';
  cacheControl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  downloadExpiration?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Int']['output']>;
  minUploadFileSize?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Buckets_Min_Fields = {
  __typename?: 'buckets_min_fields';
  cacheControl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  downloadExpiration?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Int']['output']>;
  minUploadFileSize?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "storage.buckets" */
export type Buckets_Mutation_Response = {
  __typename?: 'buckets_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Buckets>;
};

/** input type for inserting object relation for remote table "storage.buckets" */
export type Buckets_Obj_Rel_Insert_Input = {
  data: Buckets_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Buckets_On_Conflict>;
};

/** on_conflict condition type for table "storage.buckets" */
export type Buckets_On_Conflict = {
  constraint: Buckets_Constraint;
  update_columns?: Array<Buckets_Update_Column>;
  where?: InputMaybe<Buckets_Bool_Exp>;
};

/** Ordering options when selecting data from "storage.buckets". */
export type Buckets_Order_By = {
  cacheControl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  downloadExpiration?: InputMaybe<Order_By>;
  files_aggregate?: InputMaybe<Files_Aggregate_Order_By>;
  id?: InputMaybe<Order_By>;
  maxUploadFileSize?: InputMaybe<Order_By>;
  minUploadFileSize?: InputMaybe<Order_By>;
  presignedUrlsEnabled?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: storage.buckets */
export type Buckets_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** select columns of table "storage.buckets" */
export enum Buckets_Select_Column {
  /** column name */
  CacheControl = 'cacheControl',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  DownloadExpiration = 'downloadExpiration',
  /** column name */
  Id = 'id',
  /** column name */
  MaxUploadFileSize = 'maxUploadFileSize',
  /** column name */
  MinUploadFileSize = 'minUploadFileSize',
  /** column name */
  PresignedUrlsEnabled = 'presignedUrlsEnabled',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "storage.buckets" */
export type Buckets_Set_Input = {
  cacheControl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  downloadExpiration?: InputMaybe<Scalars['Int']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  maxUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  minUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  presignedUrlsEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Buckets_Stddev_Fields = {
  __typename?: 'buckets_stddev_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Buckets_Stddev_Pop_Fields = {
  __typename?: 'buckets_stddev_pop_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Buckets_Stddev_Samp_Fields = {
  __typename?: 'buckets_stddev_samp_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "buckets" */
export type Buckets_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Buckets_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Buckets_Stream_Cursor_Value_Input = {
  cacheControl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  downloadExpiration?: InputMaybe<Scalars['Int']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  maxUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  minUploadFileSize?: InputMaybe<Scalars['Int']['input']>;
  presignedUrlsEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Buckets_Sum_Fields = {
  __typename?: 'buckets_sum_fields';
  downloadExpiration?: Maybe<Scalars['Int']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Int']['output']>;
  minUploadFileSize?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "storage.buckets" */
export enum Buckets_Update_Column {
  /** column name */
  CacheControl = 'cacheControl',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  DownloadExpiration = 'downloadExpiration',
  /** column name */
  Id = 'id',
  /** column name */
  MaxUploadFileSize = 'maxUploadFileSize',
  /** column name */
  MinUploadFileSize = 'minUploadFileSize',
  /** column name */
  PresignedUrlsEnabled = 'presignedUrlsEnabled',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Buckets_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Buckets_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Buckets_Set_Input>;
  /** filter the rows which have to be updated */
  where: Buckets_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Buckets_Var_Pop_Fields = {
  __typename?: 'buckets_var_pop_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Buckets_Var_Samp_Fields = {
  __typename?: 'buckets_var_samp_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Buckets_Variance_Fields = {
  __typename?: 'buckets_variance_fields';
  downloadExpiration?: Maybe<Scalars['Float']['output']>;
  maxUploadFileSize?: Maybe<Scalars['Float']['output']>;
  minUploadFileSize?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to compare columns of type "bytea". All fields are combined with logical 'AND'. */
export type Bytea_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['bytea']['input']>;
  _gt?: InputMaybe<Scalars['bytea']['input']>;
  _gte?: InputMaybe<Scalars['bytea']['input']>;
  _in?: InputMaybe<Array<Scalars['bytea']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['bytea']['input']>;
  _lte?: InputMaybe<Scalars['bytea']['input']>;
  _neq?: InputMaybe<Scalars['bytea']['input']>;
  _nin?: InputMaybe<Array<Scalars['bytea']['input']>>;
};

/** Boolean expression to compare columns of type "citext". All fields are combined with logical 'AND'. */
export type Citext_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['citext']['input']>;
  _gt?: InputMaybe<Scalars['citext']['input']>;
  _gte?: InputMaybe<Scalars['citext']['input']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<Scalars['citext']['input']>;
  _in?: InputMaybe<Array<Scalars['citext']['input']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<Scalars['citext']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the column match the given pattern */
  _like?: InputMaybe<Scalars['citext']['input']>;
  _lt?: InputMaybe<Scalars['citext']['input']>;
  _lte?: InputMaybe<Scalars['citext']['input']>;
  _neq?: InputMaybe<Scalars['citext']['input']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<Scalars['citext']['input']>;
  _nin?: InputMaybe<Array<Scalars['citext']['input']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<Scalars['citext']['input']>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<Scalars['citext']['input']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<Scalars['citext']['input']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<Scalars['citext']['input']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<Scalars['citext']['input']>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<Scalars['citext']['input']>;
};

/** ordering argument of a cursor */
export enum Cursor_Ordering {
  /** ascending ordering of the cursor */
  Asc = 'ASC',
  /** descending ordering of the cursor */
  Desc = 'DESC'
}

/** columns and relationships of "daily_hrv" */
export type Daily_Hrv = {
  __typename?: 'daily_hrv';
  baseline_balanced_low?: Maybe<Scalars['Int']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Int']['output']>;
  baseline_low_upper?: Maybe<Scalars['Int']['output']>;
  baseline_marker_value?: Maybe<Scalars['float8']['output']>;
  calendar_date: Scalars['date']['output'];
  end_time?: Maybe<Scalars['timestamptz']['output']>;
  feedback_phrase?: Maybe<Scalars['String']['output']>;
  id: Scalars['bigint']['output'];
  last_night_5min_high?: Maybe<Scalars['Int']['output']>;
  last_night_avg?: Maybe<Scalars['Int']['output']>;
  readings?: Maybe<Scalars['jsonb']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  weekly_avg?: Maybe<Scalars['Int']['output']>;
};


/** columns and relationships of "daily_hrv" */
export type Daily_HrvReadingsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "daily_hrv" */
export type Daily_Hrv_Aggregate = {
  __typename?: 'daily_hrv_aggregate';
  aggregate?: Maybe<Daily_Hrv_Aggregate_Fields>;
  nodes: Array<Daily_Hrv>;
};

/** aggregate fields of "daily_hrv" */
export type Daily_Hrv_Aggregate_Fields = {
  __typename?: 'daily_hrv_aggregate_fields';
  avg?: Maybe<Daily_Hrv_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Daily_Hrv_Max_Fields>;
  min?: Maybe<Daily_Hrv_Min_Fields>;
  stddev?: Maybe<Daily_Hrv_Stddev_Fields>;
  stddev_pop?: Maybe<Daily_Hrv_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Daily_Hrv_Stddev_Samp_Fields>;
  sum?: Maybe<Daily_Hrv_Sum_Fields>;
  var_pop?: Maybe<Daily_Hrv_Var_Pop_Fields>;
  var_samp?: Maybe<Daily_Hrv_Var_Samp_Fields>;
  variance?: Maybe<Daily_Hrv_Variance_Fields>;
};


/** aggregate fields of "daily_hrv" */
export type Daily_Hrv_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Daily_Hrv_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Daily_Hrv_Append_Input = {
  readings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate avg on columns */
export type Daily_Hrv_Avg_Fields = {
  __typename?: 'daily_hrv_avg_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "daily_hrv". All fields are combined with a logical 'AND'. */
export type Daily_Hrv_Bool_Exp = {
  _and?: InputMaybe<Array<Daily_Hrv_Bool_Exp>>;
  _not?: InputMaybe<Daily_Hrv_Bool_Exp>;
  _or?: InputMaybe<Array<Daily_Hrv_Bool_Exp>>;
  baseline_balanced_low?: InputMaybe<Int_Comparison_Exp>;
  baseline_balanced_upper?: InputMaybe<Int_Comparison_Exp>;
  baseline_low_upper?: InputMaybe<Int_Comparison_Exp>;
  baseline_marker_value?: InputMaybe<Float8_Comparison_Exp>;
  calendar_date?: InputMaybe<Date_Comparison_Exp>;
  end_time?: InputMaybe<Timestamptz_Comparison_Exp>;
  feedback_phrase?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  last_night_5min_high?: InputMaybe<Int_Comparison_Exp>;
  last_night_avg?: InputMaybe<Int_Comparison_Exp>;
  readings?: InputMaybe<Jsonb_Comparison_Exp>;
  start_time?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  synced_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  weekly_avg?: InputMaybe<Int_Comparison_Exp>;
};

/** unique or primary key constraints on table "daily_hrv" */
export enum Daily_Hrv_Constraint {
  /** unique or primary key constraint on columns "calendar_date" */
  DailyHrvCalendarDateKey = 'daily_hrv_calendar_date_key',
  /** unique or primary key constraint on columns "id" */
  DailyHrvPkey = 'daily_hrv_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Daily_Hrv_Delete_At_Path_Input = {
  readings?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Daily_Hrv_Delete_Elem_Input = {
  readings?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Daily_Hrv_Delete_Key_Input = {
  readings?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "daily_hrv" */
export type Daily_Hrv_Inc_Input = {
  baseline_balanced_low?: InputMaybe<Scalars['Int']['input']>;
  baseline_balanced_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_low_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_marker_value?: InputMaybe<Scalars['float8']['input']>;
  last_night_5min_high?: InputMaybe<Scalars['Int']['input']>;
  last_night_avg?: InputMaybe<Scalars['Int']['input']>;
  weekly_avg?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "daily_hrv" */
export type Daily_Hrv_Insert_Input = {
  baseline_balanced_low?: InputMaybe<Scalars['Int']['input']>;
  baseline_balanced_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_low_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_marker_value?: InputMaybe<Scalars['float8']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  end_time?: InputMaybe<Scalars['timestamptz']['input']>;
  feedback_phrase?: InputMaybe<Scalars['String']['input']>;
  last_night_5min_high?: InputMaybe<Scalars['Int']['input']>;
  last_night_avg?: InputMaybe<Scalars['Int']['input']>;
  readings?: InputMaybe<Scalars['jsonb']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weekly_avg?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate max on columns */
export type Daily_Hrv_Max_Fields = {
  __typename?: 'daily_hrv_max_fields';
  baseline_balanced_low?: Maybe<Scalars['Int']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Int']['output']>;
  baseline_low_upper?: Maybe<Scalars['Int']['output']>;
  baseline_marker_value?: Maybe<Scalars['float8']['output']>;
  calendar_date?: Maybe<Scalars['date']['output']>;
  end_time?: Maybe<Scalars['timestamptz']['output']>;
  feedback_phrase?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  last_night_5min_high?: Maybe<Scalars['Int']['output']>;
  last_night_avg?: Maybe<Scalars['Int']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  weekly_avg?: Maybe<Scalars['Int']['output']>;
};

/** aggregate min on columns */
export type Daily_Hrv_Min_Fields = {
  __typename?: 'daily_hrv_min_fields';
  baseline_balanced_low?: Maybe<Scalars['Int']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Int']['output']>;
  baseline_low_upper?: Maybe<Scalars['Int']['output']>;
  baseline_marker_value?: Maybe<Scalars['float8']['output']>;
  calendar_date?: Maybe<Scalars['date']['output']>;
  end_time?: Maybe<Scalars['timestamptz']['output']>;
  feedback_phrase?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  last_night_5min_high?: Maybe<Scalars['Int']['output']>;
  last_night_avg?: Maybe<Scalars['Int']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  weekly_avg?: Maybe<Scalars['Int']['output']>;
};

/** response of any mutation on the table "daily_hrv" */
export type Daily_Hrv_Mutation_Response = {
  __typename?: 'daily_hrv_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Daily_Hrv>;
};

/** on_conflict condition type for table "daily_hrv" */
export type Daily_Hrv_On_Conflict = {
  constraint: Daily_Hrv_Constraint;
  update_columns?: Array<Daily_Hrv_Update_Column>;
  where?: InputMaybe<Daily_Hrv_Bool_Exp>;
};

/** Ordering options when selecting data from "daily_hrv". */
export type Daily_Hrv_Order_By = {
  baseline_balanced_low?: InputMaybe<Order_By>;
  baseline_balanced_upper?: InputMaybe<Order_By>;
  baseline_low_upper?: InputMaybe<Order_By>;
  baseline_marker_value?: InputMaybe<Order_By>;
  calendar_date?: InputMaybe<Order_By>;
  end_time?: InputMaybe<Order_By>;
  feedback_phrase?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_night_5min_high?: InputMaybe<Order_By>;
  last_night_avg?: InputMaybe<Order_By>;
  readings?: InputMaybe<Order_By>;
  start_time?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  synced_at?: InputMaybe<Order_By>;
  weekly_avg?: InputMaybe<Order_By>;
};

/** primary key columns input for table: daily_hrv */
export type Daily_Hrv_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Daily_Hrv_Prepend_Input = {
  readings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "daily_hrv" */
export enum Daily_Hrv_Select_Column {
  /** column name */
  BaselineBalancedLow = 'baseline_balanced_low',
  /** column name */
  BaselineBalancedUpper = 'baseline_balanced_upper',
  /** column name */
  BaselineLowUpper = 'baseline_low_upper',
  /** column name */
  BaselineMarkerValue = 'baseline_marker_value',
  /** column name */
  CalendarDate = 'calendar_date',
  /** column name */
  EndTime = 'end_time',
  /** column name */
  FeedbackPhrase = 'feedback_phrase',
  /** column name */
  Id = 'id',
  /** column name */
  LastNight_5minHigh = 'last_night_5min_high',
  /** column name */
  LastNightAvg = 'last_night_avg',
  /** column name */
  Readings = 'readings',
  /** column name */
  StartTime = 'start_time',
  /** column name */
  Status = 'status',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  WeeklyAvg = 'weekly_avg'
}

/** input type for updating data in table "daily_hrv" */
export type Daily_Hrv_Set_Input = {
  baseline_balanced_low?: InputMaybe<Scalars['Int']['input']>;
  baseline_balanced_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_low_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_marker_value?: InputMaybe<Scalars['float8']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  end_time?: InputMaybe<Scalars['timestamptz']['input']>;
  feedback_phrase?: InputMaybe<Scalars['String']['input']>;
  last_night_5min_high?: InputMaybe<Scalars['Int']['input']>;
  last_night_avg?: InputMaybe<Scalars['Int']['input']>;
  readings?: InputMaybe<Scalars['jsonb']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weekly_avg?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate stddev on columns */
export type Daily_Hrv_Stddev_Fields = {
  __typename?: 'daily_hrv_stddev_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Daily_Hrv_Stddev_Pop_Fields = {
  __typename?: 'daily_hrv_stddev_pop_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Daily_Hrv_Stddev_Samp_Fields = {
  __typename?: 'daily_hrv_stddev_samp_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "daily_hrv" */
export type Daily_Hrv_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Daily_Hrv_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Daily_Hrv_Stream_Cursor_Value_Input = {
  baseline_balanced_low?: InputMaybe<Scalars['Int']['input']>;
  baseline_balanced_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_low_upper?: InputMaybe<Scalars['Int']['input']>;
  baseline_marker_value?: InputMaybe<Scalars['float8']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  end_time?: InputMaybe<Scalars['timestamptz']['input']>;
  feedback_phrase?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  last_night_5min_high?: InputMaybe<Scalars['Int']['input']>;
  last_night_avg?: InputMaybe<Scalars['Int']['input']>;
  readings?: InputMaybe<Scalars['jsonb']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weekly_avg?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Daily_Hrv_Sum_Fields = {
  __typename?: 'daily_hrv_sum_fields';
  baseline_balanced_low?: Maybe<Scalars['Int']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Int']['output']>;
  baseline_low_upper?: Maybe<Scalars['Int']['output']>;
  baseline_marker_value?: Maybe<Scalars['float8']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  last_night_5min_high?: Maybe<Scalars['Int']['output']>;
  last_night_avg?: Maybe<Scalars['Int']['output']>;
  weekly_avg?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "daily_hrv" */
export enum Daily_Hrv_Update_Column {
  /** column name */
  BaselineBalancedLow = 'baseline_balanced_low',
  /** column name */
  BaselineBalancedUpper = 'baseline_balanced_upper',
  /** column name */
  BaselineLowUpper = 'baseline_low_upper',
  /** column name */
  BaselineMarkerValue = 'baseline_marker_value',
  /** column name */
  CalendarDate = 'calendar_date',
  /** column name */
  EndTime = 'end_time',
  /** column name */
  FeedbackPhrase = 'feedback_phrase',
  /** column name */
  LastNight_5minHigh = 'last_night_5min_high',
  /** column name */
  LastNightAvg = 'last_night_avg',
  /** column name */
  Readings = 'readings',
  /** column name */
  StartTime = 'start_time',
  /** column name */
  Status = 'status',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  WeeklyAvg = 'weekly_avg'
}

export type Daily_Hrv_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Daily_Hrv_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Daily_Hrv_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Daily_Hrv_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Daily_Hrv_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Daily_Hrv_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Daily_Hrv_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Daily_Hrv_Set_Input>;
  /** filter the rows which have to be updated */
  where: Daily_Hrv_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Daily_Hrv_Var_Pop_Fields = {
  __typename?: 'daily_hrv_var_pop_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Daily_Hrv_Var_Samp_Fields = {
  __typename?: 'daily_hrv_var_samp_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Daily_Hrv_Variance_Fields = {
  __typename?: 'daily_hrv_variance_fields';
  baseline_balanced_low?: Maybe<Scalars['Float']['output']>;
  baseline_balanced_upper?: Maybe<Scalars['Float']['output']>;
  baseline_low_upper?: Maybe<Scalars['Float']['output']>;
  baseline_marker_value?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  last_night_5min_high?: Maybe<Scalars['Float']['output']>;
  last_night_avg?: Maybe<Scalars['Float']['output']>;
  weekly_avg?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
export type Date_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['date']['input']>;
  _gt?: InputMaybe<Scalars['date']['input']>;
  _gte?: InputMaybe<Scalars['date']['input']>;
  _in?: InputMaybe<Array<Scalars['date']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['date']['input']>;
  _lte?: InputMaybe<Scalars['date']['input']>;
  _neq?: InputMaybe<Scalars['date']['input']>;
  _nin?: InputMaybe<Array<Scalars['date']['input']>>;
};

/** columns and relationships of "day_plans" */
export type Day_Plans = {
  __typename?: 'day_plans';
  date: Scalars['date']['output'];
  distance_m?: Maybe<Scalars['numeric']['output']>;
  duration_min?: Maybe<Scalars['Int']['output']>;
  effort?: Maybe<Scalars['Int']['output']>;
  elevation_gain_m?: Maybe<Scalars['numeric']['output']>;
  id: Scalars['bigint']['output'];
  note?: Maybe<Scalars['String']['output']>;
  source: Scalars['String']['output'];
  sport?: Maybe<Scalars['String']['output']>;
  sportBySport?: Maybe<Sports>;
};

/** aggregated selection of "day_plans" */
export type Day_Plans_Aggregate = {
  __typename?: 'day_plans_aggregate';
  aggregate?: Maybe<Day_Plans_Aggregate_Fields>;
  nodes: Array<Day_Plans>;
};

export type Day_Plans_Aggregate_Bool_Exp = {
  count?: InputMaybe<Day_Plans_Aggregate_Bool_Exp_Count>;
};

export type Day_Plans_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Day_Plans_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Day_Plans_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "day_plans" */
export type Day_Plans_Aggregate_Fields = {
  __typename?: 'day_plans_aggregate_fields';
  avg?: Maybe<Day_Plans_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Day_Plans_Max_Fields>;
  min?: Maybe<Day_Plans_Min_Fields>;
  stddev?: Maybe<Day_Plans_Stddev_Fields>;
  stddev_pop?: Maybe<Day_Plans_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Day_Plans_Stddev_Samp_Fields>;
  sum?: Maybe<Day_Plans_Sum_Fields>;
  var_pop?: Maybe<Day_Plans_Var_Pop_Fields>;
  var_samp?: Maybe<Day_Plans_Var_Samp_Fields>;
  variance?: Maybe<Day_Plans_Variance_Fields>;
};


/** aggregate fields of "day_plans" */
export type Day_Plans_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Day_Plans_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "day_plans" */
export type Day_Plans_Aggregate_Order_By = {
  avg?: InputMaybe<Day_Plans_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Day_Plans_Max_Order_By>;
  min?: InputMaybe<Day_Plans_Min_Order_By>;
  stddev?: InputMaybe<Day_Plans_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Day_Plans_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Day_Plans_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Day_Plans_Sum_Order_By>;
  var_pop?: InputMaybe<Day_Plans_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Day_Plans_Var_Samp_Order_By>;
  variance?: InputMaybe<Day_Plans_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "day_plans" */
export type Day_Plans_Arr_Rel_Insert_Input = {
  data: Array<Day_Plans_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Day_Plans_On_Conflict>;
};

/** aggregate avg on columns */
export type Day_Plans_Avg_Fields = {
  __typename?: 'day_plans_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "day_plans" */
export type Day_Plans_Avg_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "day_plans". All fields are combined with a logical 'AND'. */
export type Day_Plans_Bool_Exp = {
  _and?: InputMaybe<Array<Day_Plans_Bool_Exp>>;
  _not?: InputMaybe<Day_Plans_Bool_Exp>;
  _or?: InputMaybe<Array<Day_Plans_Bool_Exp>>;
  date?: InputMaybe<Date_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  note?: InputMaybe<String_Comparison_Exp>;
  sport?: InputMaybe<String_Comparison_Exp>;
  sportBySport?: InputMaybe<Sports_Bool_Exp>;
};

/** unique or primary key constraints on table "day_plans" */
export enum Day_Plans_Constraint {
  /** unique or primary key constraint on columns "id" */
  DayPlansPkey = 'day_plans_pkey'
}

/** input type for inserting data into table "day_plans" */
export type Day_Plans_Insert_Input = {
  date?: InputMaybe<Scalars['date']['input']>;
  distance_m?: InputMaybe<Scalars['numeric']['input']>;
  duration_min?: InputMaybe<Scalars['Int']['input']>;
  effort?: InputMaybe<Scalars['Int']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['numeric']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
  sportBySport?: InputMaybe<Sports_Obj_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Day_Plans_Max_Fields = {
  __typename?: 'day_plans_max_fields';
  date?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "day_plans" */
export type Day_Plans_Max_Order_By = {
  date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  note?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Day_Plans_Min_Fields = {
  __typename?: 'day_plans_min_fields';
  date?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "day_plans" */
export type Day_Plans_Min_Order_By = {
  date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  note?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "day_plans" */
export type Day_Plans_Mutation_Response = {
  __typename?: 'day_plans_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Day_Plans>;
};

/** on_conflict condition type for table "day_plans" */
export type Day_Plans_On_Conflict = {
  constraint: Day_Plans_Constraint;
  update_columns?: Array<Day_Plans_Update_Column>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};

/** Ordering options when selecting data from "day_plans". */
export type Day_Plans_Order_By = {
  date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  note?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
  sportBySport?: InputMaybe<Sports_Order_By>;
};

/** primary key columns input for table: day_plans */
export type Day_Plans_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "day_plans" */
export enum Day_Plans_Select_Column {
  /** column name */
  Date = 'date',
  /** column name */
  Id = 'id',
  /** column name */
  Note = 'note',
  /** column name */
  Sport = 'sport'
}

/** input type for updating data in table "day_plans" */
export type Day_Plans_Set_Input = {
  date?: InputMaybe<Scalars['date']['input']>;
  distance_m?: InputMaybe<Scalars['numeric']['input']>;
  duration_min?: InputMaybe<Scalars['Int']['input']>;
  effort?: InputMaybe<Scalars['Int']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['numeric']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Day_Plans_Stddev_Fields = {
  __typename?: 'day_plans_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "day_plans" */
export type Day_Plans_Stddev_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Day_Plans_Stddev_Pop_Fields = {
  __typename?: 'day_plans_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "day_plans" */
export type Day_Plans_Stddev_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Day_Plans_Stddev_Samp_Fields = {
  __typename?: 'day_plans_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "day_plans" */
export type Day_Plans_Stddev_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "day_plans" */
export type Day_Plans_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Day_Plans_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Day_Plans_Stream_Cursor_Value_Input = {
  date?: InputMaybe<Scalars['date']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Day_Plans_Sum_Fields = {
  __typename?: 'day_plans_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "day_plans" */
export type Day_Plans_Sum_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** update columns of table "day_plans" */
export enum Day_Plans_Update_Column {
  /** column name */
  Date = 'date',
  /** column name */
  Note = 'note',
  /** column name */
  Sport = 'sport'
}

export type Day_Plans_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Day_Plans_Set_Input>;
  /** filter the rows which have to be updated */
  where: Day_Plans_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Day_Plans_Var_Pop_Fields = {
  __typename?: 'day_plans_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "day_plans" */
export type Day_Plans_Var_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Day_Plans_Var_Samp_Fields = {
  __typename?: 'day_plans_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "day_plans" */
export type Day_Plans_Var_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Day_Plans_Variance_Fields = {
  __typename?: 'day_plans_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "day_plans" */
export type Day_Plans_Variance_Order_By = {
  id?: InputMaybe<Order_By>;
};

/** columns and relationships of "exercises" */
export type Exercises = {
  __typename?: 'exercises';
  categories: Array<Scalars['String']['output']>;
  id: Scalars['bigint']['output'];
  name: Scalars['String']['output'];
};

/** aggregated selection of "exercises" */
export type Exercises_Aggregate = {
  __typename?: 'exercises_aggregate';
  aggregate?: Maybe<Exercises_Aggregate_Fields>;
  nodes: Array<Exercises>;
};

/** aggregate fields of "exercises" */
export type Exercises_Aggregate_Fields = {
  __typename?: 'exercises_aggregate_fields';
  avg?: Maybe<Exercises_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Exercises_Max_Fields>;
  min?: Maybe<Exercises_Min_Fields>;
  stddev?: Maybe<Exercises_Stddev_Fields>;
  stddev_pop?: Maybe<Exercises_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Exercises_Stddev_Samp_Fields>;
  sum?: Maybe<Exercises_Sum_Fields>;
  var_pop?: Maybe<Exercises_Var_Pop_Fields>;
  var_samp?: Maybe<Exercises_Var_Samp_Fields>;
  variance?: Maybe<Exercises_Variance_Fields>;
};


/** aggregate fields of "exercises" */
export type Exercises_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Exercises_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Exercises_Avg_Fields = {
  __typename?: 'exercises_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "exercises". All fields are combined with a logical 'AND'. */
export type Exercises_Bool_Exp = {
  _and?: InputMaybe<Array<Exercises_Bool_Exp>>;
  _not?: InputMaybe<Exercises_Bool_Exp>;
  _or?: InputMaybe<Array<Exercises_Bool_Exp>>;
  categories?: InputMaybe<String_Array_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "exercises" */
export enum Exercises_Constraint {
  /** unique or primary key constraint on columns  */
  ExercisesNameLowerKey = 'exercises_name_lower_key',
  /** unique or primary key constraint on columns "id" */
  ExercisesPkey = 'exercises_pkey'
}

/** input type for inserting data into table "exercises" */
export type Exercises_Insert_Input = {
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Exercises_Max_Fields = {
  __typename?: 'exercises_max_fields';
  categories?: Maybe<Array<Scalars['String']['output']>>;
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Exercises_Min_Fields = {
  __typename?: 'exercises_min_fields';
  categories?: Maybe<Array<Scalars['String']['output']>>;
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "exercises" */
export type Exercises_Mutation_Response = {
  __typename?: 'exercises_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Exercises>;
};

/** on_conflict condition type for table "exercises" */
export type Exercises_On_Conflict = {
  constraint: Exercises_Constraint;
  update_columns?: Array<Exercises_Update_Column>;
  where?: InputMaybe<Exercises_Bool_Exp>;
};

/** Ordering options when selecting data from "exercises". */
export type Exercises_Order_By = {
  categories?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
};

/** primary key columns input for table: exercises */
export type Exercises_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "exercises" */
export enum Exercises_Select_Column {
  /** column name */
  Categories = 'categories',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name'
}

/** input type for updating data in table "exercises" */
export type Exercises_Set_Input = {
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Exercises_Stddev_Fields = {
  __typename?: 'exercises_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Exercises_Stddev_Pop_Fields = {
  __typename?: 'exercises_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Exercises_Stddev_Samp_Fields = {
  __typename?: 'exercises_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "exercises" */
export type Exercises_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Exercises_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Exercises_Stream_Cursor_Value_Input = {
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Exercises_Sum_Fields = {
  __typename?: 'exercises_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
};

/** update columns of table "exercises" */
export enum Exercises_Update_Column {
  /** column name */
  Categories = 'categories',
  /** column name */
  Name = 'name'
}

export type Exercises_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Exercises_Set_Input>;
  /** filter the rows which have to be updated */
  where: Exercises_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Exercises_Var_Pop_Fields = {
  __typename?: 'exercises_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Exercises_Var_Samp_Fields = {
  __typename?: 'exercises_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Exercises_Variance_Fields = {
  __typename?: 'exercises_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "storage.files" */
export type Files = {
  __typename?: 'files';
  /** An object relationship */
  bucket: Buckets;
  bucketId: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  etag?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  isUploaded?: Maybe<Scalars['Boolean']['output']>;
  metadata?: Maybe<Scalars['jsonb']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['Int']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  uploadedByUserId?: Maybe<Scalars['uuid']['output']>;
};


/** columns and relationships of "storage.files" */
export type FilesMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "storage.files" */
export type Files_Aggregate = {
  __typename?: 'files_aggregate';
  aggregate?: Maybe<Files_Aggregate_Fields>;
  nodes: Array<Files>;
};

export type Files_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Files_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Files_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Files_Aggregate_Bool_Exp_Count>;
};

export type Files_Aggregate_Bool_Exp_Bool_And = {
  arguments: Files_Select_Column_Files_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Files_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Files_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Files_Select_Column_Files_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Files_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Files_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Files_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Files_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "storage.files" */
export type Files_Aggregate_Fields = {
  __typename?: 'files_aggregate_fields';
  avg?: Maybe<Files_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Files_Max_Fields>;
  min?: Maybe<Files_Min_Fields>;
  stddev?: Maybe<Files_Stddev_Fields>;
  stddev_pop?: Maybe<Files_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Files_Stddev_Samp_Fields>;
  sum?: Maybe<Files_Sum_Fields>;
  var_pop?: Maybe<Files_Var_Pop_Fields>;
  var_samp?: Maybe<Files_Var_Samp_Fields>;
  variance?: Maybe<Files_Variance_Fields>;
};


/** aggregate fields of "storage.files" */
export type Files_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Files_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "storage.files" */
export type Files_Aggregate_Order_By = {
  avg?: InputMaybe<Files_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Files_Max_Order_By>;
  min?: InputMaybe<Files_Min_Order_By>;
  stddev?: InputMaybe<Files_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Files_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Files_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Files_Sum_Order_By>;
  var_pop?: InputMaybe<Files_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Files_Var_Samp_Order_By>;
  variance?: InputMaybe<Files_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Files_Append_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "storage.files" */
export type Files_Arr_Rel_Insert_Input = {
  data: Array<Files_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Files_On_Conflict>;
};

/** aggregate avg on columns */
export type Files_Avg_Fields = {
  __typename?: 'files_avg_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "storage.files" */
export type Files_Avg_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "storage.files". All fields are combined with a logical 'AND'. */
export type Files_Bool_Exp = {
  _and?: InputMaybe<Array<Files_Bool_Exp>>;
  _not?: InputMaybe<Files_Bool_Exp>;
  _or?: InputMaybe<Array<Files_Bool_Exp>>;
  bucket?: InputMaybe<Buckets_Bool_Exp>;
  bucketId?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  etag?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  isUploaded?: InputMaybe<Boolean_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  mimeType?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  size?: InputMaybe<Int_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  uploadedByUserId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "storage.files" */
export enum Files_Constraint {
  /** unique or primary key constraint on columns "id" */
  FilesPkey = 'files_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Files_Delete_At_Path_Input = {
  metadata?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Files_Delete_Elem_Input = {
  metadata?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Files_Delete_Key_Input = {
  metadata?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "storage.files" */
export type Files_Inc_Input = {
  size?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "storage.files" */
export type Files_Insert_Input = {
  bucket?: InputMaybe<Buckets_Obj_Rel_Insert_Input>;
  bucketId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  etag?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isUploaded?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  uploadedByUserId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Files_Max_Fields = {
  __typename?: 'files_max_fields';
  bucketId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  etag?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  uploadedByUserId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "storage.files" */
export type Files_Max_Order_By = {
  bucketId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  etag?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  mimeType?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  uploadedByUserId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Files_Min_Fields = {
  __typename?: 'files_min_fields';
  bucketId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  etag?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  uploadedByUserId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "storage.files" */
export type Files_Min_Order_By = {
  bucketId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  etag?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  mimeType?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  uploadedByUserId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "storage.files" */
export type Files_Mutation_Response = {
  __typename?: 'files_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Files>;
};

/** input type for inserting object relation for remote table "storage.files" */
export type Files_Obj_Rel_Insert_Input = {
  data: Files_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Files_On_Conflict>;
};

/** on_conflict condition type for table "storage.files" */
export type Files_On_Conflict = {
  constraint: Files_Constraint;
  update_columns?: Array<Files_Update_Column>;
  where?: InputMaybe<Files_Bool_Exp>;
};

/** Ordering options when selecting data from "storage.files". */
export type Files_Order_By = {
  bucket?: InputMaybe<Buckets_Order_By>;
  bucketId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  etag?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  isUploaded?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  mimeType?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  uploadedByUserId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: storage.files */
export type Files_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Files_Prepend_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "storage.files" */
export enum Files_Select_Column {
  /** column name */
  BucketId = 'bucketId',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Etag = 'etag',
  /** column name */
  Id = 'id',
  /** column name */
  IsUploaded = 'isUploaded',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  MimeType = 'mimeType',
  /** column name */
  Name = 'name',
  /** column name */
  Size = 'size',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UploadedByUserId = 'uploadedByUserId'
}

/** select "files_aggregate_bool_exp_bool_and_arguments_columns" columns of table "storage.files" */
export enum Files_Select_Column_Files_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsUploaded = 'isUploaded'
}

/** select "files_aggregate_bool_exp_bool_or_arguments_columns" columns of table "storage.files" */
export enum Files_Select_Column_Files_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsUploaded = 'isUploaded'
}

/** input type for updating data in table "storage.files" */
export type Files_Set_Input = {
  bucketId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  etag?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isUploaded?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  uploadedByUserId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate stddev on columns */
export type Files_Stddev_Fields = {
  __typename?: 'files_stddev_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "storage.files" */
export type Files_Stddev_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Files_Stddev_Pop_Fields = {
  __typename?: 'files_stddev_pop_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "storage.files" */
export type Files_Stddev_Pop_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Files_Stddev_Samp_Fields = {
  __typename?: 'files_stddev_samp_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "storage.files" */
export type Files_Stddev_Samp_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "files" */
export type Files_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Files_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Files_Stream_Cursor_Value_Input = {
  bucketId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  etag?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isUploaded?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  uploadedByUserId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate sum on columns */
export type Files_Sum_Fields = {
  __typename?: 'files_sum_fields';
  size?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "storage.files" */
export type Files_Sum_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** update columns of table "storage.files" */
export enum Files_Update_Column {
  /** column name */
  BucketId = 'bucketId',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Etag = 'etag',
  /** column name */
  Id = 'id',
  /** column name */
  IsUploaded = 'isUploaded',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  MimeType = 'mimeType',
  /** column name */
  Name = 'name',
  /** column name */
  Size = 'size',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UploadedByUserId = 'uploadedByUserId'
}

export type Files_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Files_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Files_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Files_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Files_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Files_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Files_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Files_Set_Input>;
  /** filter the rows which have to be updated */
  where: Files_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Files_Var_Pop_Fields = {
  __typename?: 'files_var_pop_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "storage.files" */
export type Files_Var_Pop_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Files_Var_Samp_Fields = {
  __typename?: 'files_var_samp_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "storage.files" */
export type Files_Var_Samp_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Files_Variance_Fields = {
  __typename?: 'files_variance_fields';
  size?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "storage.files" */
export type Files_Variance_Order_By = {
  size?: InputMaybe<Order_By>;
};

/** Boolean expression to compare columns of type "float8". All fields are combined with logical 'AND'. */
export type Float8_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['float8']['input']>;
  _gt?: InputMaybe<Scalars['float8']['input']>;
  _gte?: InputMaybe<Scalars['float8']['input']>;
  _in?: InputMaybe<Array<Scalars['float8']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['float8']['input']>;
  _lte?: InputMaybe<Scalars['float8']['input']>;
  _neq?: InputMaybe<Scalars['float8']['input']>;
  _nin?: InputMaybe<Array<Scalars['float8']['input']>>;
};

/** columns and relationships of "food_options" */
export type Food_Options = {
  __typename?: 'food_options';
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "food_options" */
export type Food_Options_Aggregate = {
  __typename?: 'food_options_aggregate';
  aggregate?: Maybe<Food_Options_Aggregate_Fields>;
  nodes: Array<Food_Options>;
};

/** aggregate fields of "food_options" */
export type Food_Options_Aggregate_Fields = {
  __typename?: 'food_options_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Food_Options_Max_Fields>;
  min?: Maybe<Food_Options_Min_Fields>;
};


/** aggregate fields of "food_options" */
export type Food_Options_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Food_Options_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "food_options". All fields are combined with a logical 'AND'. */
export type Food_Options_Bool_Exp = {
  _and?: InputMaybe<Array<Food_Options_Bool_Exp>>;
  _not?: InputMaybe<Food_Options_Bool_Exp>;
  _or?: InputMaybe<Array<Food_Options_Bool_Exp>>;
  value?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type Food_Options_Max_Fields = {
  __typename?: 'food_options_max_fields';
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Food_Options_Min_Fields = {
  __typename?: 'food_options_min_fields';
  value?: Maybe<Scalars['String']['output']>;
};

/** Ordering options when selecting data from "food_options". */
export type Food_Options_Order_By = {
  value?: InputMaybe<Order_By>;
};

/** select columns of table "food_options" */
export enum Food_Options_Select_Column {
  /** column name */
  Value = 'value'
}

/** Streaming cursor of the table "food_options" */
export type Food_Options_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Food_Options_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Food_Options_Stream_Cursor_Value_Input = {
  value?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "gap_curve" */
export type Gap_Curve = {
  __typename?: 'gap_curve';
  activities?: Maybe<Scalars['Int']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['smallint']['output']>;
  windows?: Maybe<Scalars['Int']['output']>;
};

/** aggregated selection of "gap_curve" */
export type Gap_Curve_Aggregate = {
  __typename?: 'gap_curve_aggregate';
  aggregate?: Maybe<Gap_Curve_Aggregate_Fields>;
  nodes: Array<Gap_Curve>;
};

/** aggregate fields of "gap_curve" */
export type Gap_Curve_Aggregate_Fields = {
  __typename?: 'gap_curve_aggregate_fields';
  avg?: Maybe<Gap_Curve_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Gap_Curve_Max_Fields>;
  min?: Maybe<Gap_Curve_Min_Fields>;
  stddev?: Maybe<Gap_Curve_Stddev_Fields>;
  stddev_pop?: Maybe<Gap_Curve_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Gap_Curve_Stddev_Samp_Fields>;
  sum?: Maybe<Gap_Curve_Sum_Fields>;
  var_pop?: Maybe<Gap_Curve_Var_Pop_Fields>;
  var_samp?: Maybe<Gap_Curve_Var_Samp_Fields>;
  variance?: Maybe<Gap_Curve_Variance_Fields>;
};


/** aggregate fields of "gap_curve" */
export type Gap_Curve_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Gap_Curve_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Gap_Curve_Avg_Fields = {
  __typename?: 'gap_curve_avg_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "gap_curve". All fields are combined with a logical 'AND'. */
export type Gap_Curve_Bool_Exp = {
  _and?: InputMaybe<Array<Gap_Curve_Bool_Exp>>;
  _not?: InputMaybe<Gap_Curve_Bool_Exp>;
  _or?: InputMaybe<Array<Gap_Curve_Bool_Exp>>;
  activities?: InputMaybe<Int_Comparison_Exp>;
  factor?: InputMaybe<Float_Comparison_Exp>;
  grade_pct?: InputMaybe<Smallint_Comparison_Exp>;
  windows?: InputMaybe<Int_Comparison_Exp>;
};

/** aggregate max on columns */
export type Gap_Curve_Max_Fields = {
  __typename?: 'gap_curve_max_fields';
  activities?: Maybe<Scalars['Int']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['smallint']['output']>;
  windows?: Maybe<Scalars['Int']['output']>;
};

/** aggregate min on columns */
export type Gap_Curve_Min_Fields = {
  __typename?: 'gap_curve_min_fields';
  activities?: Maybe<Scalars['Int']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['smallint']['output']>;
  windows?: Maybe<Scalars['Int']['output']>;
};

/** Ordering options when selecting data from "gap_curve". */
export type Gap_Curve_Order_By = {
  activities?: InputMaybe<Order_By>;
  factor?: InputMaybe<Order_By>;
  grade_pct?: InputMaybe<Order_By>;
  windows?: InputMaybe<Order_By>;
};

/** select columns of table "gap_curve" */
export enum Gap_Curve_Select_Column {
  /** column name */
  Activities = 'activities',
  /** column name */
  Factor = 'factor',
  /** column name */
  GradePct = 'grade_pct',
  /** column name */
  Windows = 'windows'
}

/** aggregate stddev on columns */
export type Gap_Curve_Stddev_Fields = {
  __typename?: 'gap_curve_stddev_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Gap_Curve_Stddev_Pop_Fields = {
  __typename?: 'gap_curve_stddev_pop_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Gap_Curve_Stddev_Samp_Fields = {
  __typename?: 'gap_curve_stddev_samp_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "gap_curve" */
export type Gap_Curve_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Gap_Curve_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Gap_Curve_Stream_Cursor_Value_Input = {
  activities?: InputMaybe<Scalars['Int']['input']>;
  factor?: InputMaybe<Scalars['Float']['input']>;
  grade_pct?: InputMaybe<Scalars['smallint']['input']>;
  windows?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Gap_Curve_Sum_Fields = {
  __typename?: 'gap_curve_sum_fields';
  activities?: Maybe<Scalars['Int']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['smallint']['output']>;
  windows?: Maybe<Scalars['Int']['output']>;
};

/** aggregate var_pop on columns */
export type Gap_Curve_Var_Pop_Fields = {
  __typename?: 'gap_curve_var_pop_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Gap_Curve_Var_Samp_Fields = {
  __typename?: 'gap_curve_var_samp_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Gap_Curve_Variance_Fields = {
  __typename?: 'gap_curve_variance_fields';
  activities?: Maybe<Scalars['Float']['output']>;
  factor?: Maybe<Scalars['Float']['output']>;
  grade_pct?: Maybe<Scalars['Float']['output']>;
  windows?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "gap_trend" */
export type Gap_Trend = {
  __typename?: 'gap_trend';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Int']['output']>;
  quarter?: Maybe<Scalars['date']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Int']['output']>;
};

/** aggregated selection of "gap_trend" */
export type Gap_Trend_Aggregate = {
  __typename?: 'gap_trend_aggregate';
  aggregate?: Maybe<Gap_Trend_Aggregate_Fields>;
  nodes: Array<Gap_Trend>;
};

/** aggregate fields of "gap_trend" */
export type Gap_Trend_Aggregate_Fields = {
  __typename?: 'gap_trend_aggregate_fields';
  avg?: Maybe<Gap_Trend_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Gap_Trend_Max_Fields>;
  min?: Maybe<Gap_Trend_Min_Fields>;
  stddev?: Maybe<Gap_Trend_Stddev_Fields>;
  stddev_pop?: Maybe<Gap_Trend_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Gap_Trend_Stddev_Samp_Fields>;
  sum?: Maybe<Gap_Trend_Sum_Fields>;
  var_pop?: Maybe<Gap_Trend_Var_Pop_Fields>;
  var_samp?: Maybe<Gap_Trend_Var_Samp_Fields>;
  variance?: Maybe<Gap_Trend_Variance_Fields>;
};


/** aggregate fields of "gap_trend" */
export type Gap_Trend_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Gap_Trend_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Gap_Trend_Avg_Fields = {
  __typename?: 'gap_trend_avg_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "gap_trend". All fields are combined with a logical 'AND'. */
export type Gap_Trend_Bool_Exp = {
  _and?: InputMaybe<Array<Gap_Trend_Bool_Exp>>;
  _not?: InputMaybe<Gap_Trend_Bool_Exp>;
  _or?: InputMaybe<Array<Gap_Trend_Bool_Exp>>;
  downhill_index?: InputMaybe<Float_Comparison_Exp>;
  downhill_windows?: InputMaybe<Int_Comparison_Exp>;
  quarter?: InputMaybe<Date_Comparison_Exp>;
  uphill_index?: InputMaybe<Float_Comparison_Exp>;
  uphill_windows?: InputMaybe<Int_Comparison_Exp>;
};

/** aggregate max on columns */
export type Gap_Trend_Max_Fields = {
  __typename?: 'gap_trend_max_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Int']['output']>;
  quarter?: Maybe<Scalars['date']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Int']['output']>;
};

/** aggregate min on columns */
export type Gap_Trend_Min_Fields = {
  __typename?: 'gap_trend_min_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Int']['output']>;
  quarter?: Maybe<Scalars['date']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Int']['output']>;
};

/** Ordering options when selecting data from "gap_trend". */
export type Gap_Trend_Order_By = {
  downhill_index?: InputMaybe<Order_By>;
  downhill_windows?: InputMaybe<Order_By>;
  quarter?: InputMaybe<Order_By>;
  uphill_index?: InputMaybe<Order_By>;
  uphill_windows?: InputMaybe<Order_By>;
};

/** select columns of table "gap_trend" */
export enum Gap_Trend_Select_Column {
  /** column name */
  DownhillIndex = 'downhill_index',
  /** column name */
  DownhillWindows = 'downhill_windows',
  /** column name */
  Quarter = 'quarter',
  /** column name */
  UphillIndex = 'uphill_index',
  /** column name */
  UphillWindows = 'uphill_windows'
}

/** aggregate stddev on columns */
export type Gap_Trend_Stddev_Fields = {
  __typename?: 'gap_trend_stddev_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Gap_Trend_Stddev_Pop_Fields = {
  __typename?: 'gap_trend_stddev_pop_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Gap_Trend_Stddev_Samp_Fields = {
  __typename?: 'gap_trend_stddev_samp_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "gap_trend" */
export type Gap_Trend_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Gap_Trend_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Gap_Trend_Stream_Cursor_Value_Input = {
  downhill_index?: InputMaybe<Scalars['Float']['input']>;
  downhill_windows?: InputMaybe<Scalars['Int']['input']>;
  quarter?: InputMaybe<Scalars['date']['input']>;
  uphill_index?: InputMaybe<Scalars['Float']['input']>;
  uphill_windows?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Gap_Trend_Sum_Fields = {
  __typename?: 'gap_trend_sum_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Int']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Int']['output']>;
};

/** aggregate var_pop on columns */
export type Gap_Trend_Var_Pop_Fields = {
  __typename?: 'gap_trend_var_pop_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Gap_Trend_Var_Samp_Fields = {
  __typename?: 'gap_trend_var_samp_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Gap_Trend_Variance_Fields = {
  __typename?: 'gap_trend_variance_fields';
  downhill_index?: Maybe<Scalars['Float']['output']>;
  downhill_windows?: Maybe<Scalars['Float']['output']>;
  uphill_index?: Maybe<Scalars['Float']['output']>;
  uphill_windows?: Maybe<Scalars['Float']['output']>;
};

export type Geography_Cast_Exp = {
  geometry?: InputMaybe<Geometry_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "geography". All fields are combined with logical 'AND'. */
export type Geography_Comparison_Exp = {
  _cast?: InputMaybe<Geography_Cast_Exp>;
  _eq?: InputMaybe<Scalars['geography']['input']>;
  _gt?: InputMaybe<Scalars['geography']['input']>;
  _gte?: InputMaybe<Scalars['geography']['input']>;
  _in?: InputMaybe<Array<Scalars['geography']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['geography']['input']>;
  _lte?: InputMaybe<Scalars['geography']['input']>;
  _neq?: InputMaybe<Scalars['geography']['input']>;
  _nin?: InputMaybe<Array<Scalars['geography']['input']>>;
  /** is the column within a given distance from the given geography value */
  _st_d_within?: InputMaybe<St_D_Within_Geography_Input>;
  /** does the column spatially intersect the given geography value */
  _st_intersects?: InputMaybe<Scalars['geography']['input']>;
};

export type Geometry_Cast_Exp = {
  geography?: InputMaybe<Geography_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "geometry". All fields are combined with logical 'AND'. */
export type Geometry_Comparison_Exp = {
  _cast?: InputMaybe<Geometry_Cast_Exp>;
  _eq?: InputMaybe<Scalars['geometry']['input']>;
  _gt?: InputMaybe<Scalars['geometry']['input']>;
  _gte?: InputMaybe<Scalars['geometry']['input']>;
  _in?: InputMaybe<Array<Scalars['geometry']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['geometry']['input']>;
  _lte?: InputMaybe<Scalars['geometry']['input']>;
  _neq?: InputMaybe<Scalars['geometry']['input']>;
  _nin?: InputMaybe<Array<Scalars['geometry']['input']>>;
  /** is the column within a given 3D distance from the given geometry value */
  _st_3d_d_within?: InputMaybe<St_D_Within_Input>;
  /** does the column spatially intersect the given geometry value in 3D */
  _st_3d_intersects?: InputMaybe<Scalars['geometry']['input']>;
  /** does the column contain the given geometry value */
  _st_contains?: InputMaybe<Scalars['geometry']['input']>;
  /** does the column cross the given geometry value */
  _st_crosses?: InputMaybe<Scalars['geometry']['input']>;
  /** is the column within a given distance from the given geometry value */
  _st_d_within?: InputMaybe<St_D_Within_Input>;
  /** is the column equal to given geometry value (directionality is ignored) */
  _st_equals?: InputMaybe<Scalars['geometry']['input']>;
  /** does the column spatially intersect the given geometry value */
  _st_intersects?: InputMaybe<Scalars['geometry']['input']>;
  /** does the column 'spatially overlap' (intersect but not completely contain) the given geometry value */
  _st_overlaps?: InputMaybe<Scalars['geometry']['input']>;
  /** does the column have atleast one point in common with the given geometry value */
  _st_touches?: InputMaybe<Scalars['geometry']['input']>;
  /** is the column contained in the given geometry value */
  _st_within?: InputMaybe<Scalars['geometry']['input']>;
};

/** columns and relationships of "journal_entries" */
export type Journal_Entries = {
  __typename?: 'journal_entries';
  data?: Maybe<Scalars['jsonb']['output']>;
  end_date?: Maybe<Scalars['date']['output']>;
  id: Scalars['bigint']['output'];
  /** An object relationship */
  journalKindByKind: Journal_Kinds;
  kind: Scalars['String']['output'];
  note?: Maybe<Scalars['String']['output']>;
  severity?: Maybe<Scalars['smallint']['output']>;
  start_date: Scalars['date']['output'];
  title: Scalars['String']['output'];
};


/** columns and relationships of "journal_entries" */
export type Journal_EntriesDataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "journal_entries" */
export type Journal_Entries_Aggregate = {
  __typename?: 'journal_entries_aggregate';
  aggregate?: Maybe<Journal_Entries_Aggregate_Fields>;
  nodes: Array<Journal_Entries>;
};

export type Journal_Entries_Aggregate_Bool_Exp = {
  count?: InputMaybe<Journal_Entries_Aggregate_Bool_Exp_Count>;
};

export type Journal_Entries_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Journal_Entries_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "journal_entries" */
export type Journal_Entries_Aggregate_Fields = {
  __typename?: 'journal_entries_aggregate_fields';
  avg?: Maybe<Journal_Entries_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Journal_Entries_Max_Fields>;
  min?: Maybe<Journal_Entries_Min_Fields>;
  stddev?: Maybe<Journal_Entries_Stddev_Fields>;
  stddev_pop?: Maybe<Journal_Entries_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Journal_Entries_Stddev_Samp_Fields>;
  sum?: Maybe<Journal_Entries_Sum_Fields>;
  var_pop?: Maybe<Journal_Entries_Var_Pop_Fields>;
  var_samp?: Maybe<Journal_Entries_Var_Samp_Fields>;
  variance?: Maybe<Journal_Entries_Variance_Fields>;
};


/** aggregate fields of "journal_entries" */
export type Journal_Entries_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "journal_entries" */
export type Journal_Entries_Aggregate_Order_By = {
  avg?: InputMaybe<Journal_Entries_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Journal_Entries_Max_Order_By>;
  min?: InputMaybe<Journal_Entries_Min_Order_By>;
  stddev?: InputMaybe<Journal_Entries_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Journal_Entries_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Journal_Entries_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Journal_Entries_Sum_Order_By>;
  var_pop?: InputMaybe<Journal_Entries_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Journal_Entries_Var_Samp_Order_By>;
  variance?: InputMaybe<Journal_Entries_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Journal_Entries_Append_Input = {
  data?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "journal_entries" */
export type Journal_Entries_Arr_Rel_Insert_Input = {
  data: Array<Journal_Entries_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Journal_Entries_On_Conflict>;
};

/** aggregate avg on columns */
export type Journal_Entries_Avg_Fields = {
  __typename?: 'journal_entries_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "journal_entries" */
export type Journal_Entries_Avg_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "journal_entries". All fields are combined with a logical 'AND'. */
export type Journal_Entries_Bool_Exp = {
  _and?: InputMaybe<Array<Journal_Entries_Bool_Exp>>;
  _not?: InputMaybe<Journal_Entries_Bool_Exp>;
  _or?: InputMaybe<Array<Journal_Entries_Bool_Exp>>;
  data?: InputMaybe<Jsonb_Comparison_Exp>;
  end_date?: InputMaybe<Date_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  journalKindByKind?: InputMaybe<Journal_Kinds_Bool_Exp>;
  kind?: InputMaybe<String_Comparison_Exp>;
  note?: InputMaybe<String_Comparison_Exp>;
  severity?: InputMaybe<Smallint_Comparison_Exp>;
  start_date?: InputMaybe<Date_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "journal_entries" */
export enum Journal_Entries_Constraint {
  /** unique or primary key constraint on columns "id" */
  JournalEntriesPkey = 'journal_entries_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Journal_Entries_Delete_At_Path_Input = {
  data?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Journal_Entries_Delete_Elem_Input = {
  data?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Journal_Entries_Delete_Key_Input = {
  data?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "journal_entries" */
export type Journal_Entries_Inc_Input = {
  severity?: InputMaybe<Scalars['smallint']['input']>;
};

/** input type for inserting data into table "journal_entries" */
export type Journal_Entries_Insert_Input = {
  data?: InputMaybe<Scalars['jsonb']['input']>;
  end_date?: InputMaybe<Scalars['date']['input']>;
  journalKindByKind?: InputMaybe<Journal_Kinds_Obj_Rel_Insert_Input>;
  kind?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  severity?: InputMaybe<Scalars['smallint']['input']>;
  start_date?: InputMaybe<Scalars['date']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Journal_Entries_Max_Fields = {
  __typename?: 'journal_entries_max_fields';
  end_date?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  severity?: Maybe<Scalars['smallint']['output']>;
  start_date?: Maybe<Scalars['date']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "journal_entries" */
export type Journal_Entries_Max_Order_By = {
  end_date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  note?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
  start_date?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Journal_Entries_Min_Fields = {
  __typename?: 'journal_entries_min_fields';
  end_date?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  severity?: Maybe<Scalars['smallint']['output']>;
  start_date?: Maybe<Scalars['date']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "journal_entries" */
export type Journal_Entries_Min_Order_By = {
  end_date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  note?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
  start_date?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "journal_entries" */
export type Journal_Entries_Mutation_Response = {
  __typename?: 'journal_entries_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Journal_Entries>;
};

/** on_conflict condition type for table "journal_entries" */
export type Journal_Entries_On_Conflict = {
  constraint: Journal_Entries_Constraint;
  update_columns?: Array<Journal_Entries_Update_Column>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};

/** Ordering options when selecting data from "journal_entries". */
export type Journal_Entries_Order_By = {
  data?: InputMaybe<Order_By>;
  end_date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  journalKindByKind?: InputMaybe<Journal_Kinds_Order_By>;
  kind?: InputMaybe<Order_By>;
  note?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
  start_date?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** primary key columns input for table: journal_entries */
export type Journal_Entries_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Journal_Entries_Prepend_Input = {
  data?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "journal_entries" */
export enum Journal_Entries_Select_Column {
  /** column name */
  Data = 'data',
  /** column name */
  EndDate = 'end_date',
  /** column name */
  Id = 'id',
  /** column name */
  Kind = 'kind',
  /** column name */
  Note = 'note',
  /** column name */
  Severity = 'severity',
  /** column name */
  StartDate = 'start_date',
  /** column name */
  Title = 'title'
}

/** input type for updating data in table "journal_entries" */
export type Journal_Entries_Set_Input = {
  data?: InputMaybe<Scalars['jsonb']['input']>;
  end_date?: InputMaybe<Scalars['date']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  severity?: InputMaybe<Scalars['smallint']['input']>;
  start_date?: InputMaybe<Scalars['date']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Journal_Entries_Stddev_Fields = {
  __typename?: 'journal_entries_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "journal_entries" */
export type Journal_Entries_Stddev_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Journal_Entries_Stddev_Pop_Fields = {
  __typename?: 'journal_entries_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "journal_entries" */
export type Journal_Entries_Stddev_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Journal_Entries_Stddev_Samp_Fields = {
  __typename?: 'journal_entries_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "journal_entries" */
export type Journal_Entries_Stddev_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "journal_entries" */
export type Journal_Entries_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Journal_Entries_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Journal_Entries_Stream_Cursor_Value_Input = {
  data?: InputMaybe<Scalars['jsonb']['input']>;
  end_date?: InputMaybe<Scalars['date']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  severity?: InputMaybe<Scalars['smallint']['input']>;
  start_date?: InputMaybe<Scalars['date']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Journal_Entries_Sum_Fields = {
  __typename?: 'journal_entries_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  severity?: Maybe<Scalars['smallint']['output']>;
};

/** order by sum() on columns of table "journal_entries" */
export type Journal_Entries_Sum_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** update columns of table "journal_entries" */
export enum Journal_Entries_Update_Column {
  /** column name */
  Data = 'data',
  /** column name */
  EndDate = 'end_date',
  /** column name */
  Kind = 'kind',
  /** column name */
  Note = 'note',
  /** column name */
  Severity = 'severity',
  /** column name */
  StartDate = 'start_date',
  /** column name */
  Title = 'title'
}

export type Journal_Entries_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Journal_Entries_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Journal_Entries_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Journal_Entries_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Journal_Entries_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Journal_Entries_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Journal_Entries_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Journal_Entries_Set_Input>;
  /** filter the rows which have to be updated */
  where: Journal_Entries_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Journal_Entries_Var_Pop_Fields = {
  __typename?: 'journal_entries_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "journal_entries" */
export type Journal_Entries_Var_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Journal_Entries_Var_Samp_Fields = {
  __typename?: 'journal_entries_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "journal_entries" */
export type Journal_Entries_Var_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Journal_Entries_Variance_Fields = {
  __typename?: 'journal_entries_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
  severity?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "journal_entries" */
export type Journal_Entries_Variance_Order_By = {
  id?: InputMaybe<Order_By>;
  severity?: InputMaybe<Order_By>;
};

/** columns and relationships of "journal_kinds" */
export type Journal_Kinds = {
  __typename?: 'journal_kinds';
  color: Scalars['String']['output'];
  /** An array relationship */
  entries: Array<Journal_Entries>;
  /** An aggregate relationship */
  entries_aggregate: Journal_Entries_Aggregate;
  has_severity: Scalars['Boolean']['output'];
  icon: Scalars['String']['output'];
  label: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
  value: Scalars['String']['output'];
};


/** columns and relationships of "journal_kinds" */
export type Journal_KindsEntriesArgs = {
  distinct_on?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Entries_Order_By>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};


/** columns and relationships of "journal_kinds" */
export type Journal_KindsEntries_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Entries_Order_By>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};

/** aggregated selection of "journal_kinds" */
export type Journal_Kinds_Aggregate = {
  __typename?: 'journal_kinds_aggregate';
  aggregate?: Maybe<Journal_Kinds_Aggregate_Fields>;
  nodes: Array<Journal_Kinds>;
};

/** aggregate fields of "journal_kinds" */
export type Journal_Kinds_Aggregate_Fields = {
  __typename?: 'journal_kinds_aggregate_fields';
  avg?: Maybe<Journal_Kinds_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Journal_Kinds_Max_Fields>;
  min?: Maybe<Journal_Kinds_Min_Fields>;
  stddev?: Maybe<Journal_Kinds_Stddev_Fields>;
  stddev_pop?: Maybe<Journal_Kinds_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Journal_Kinds_Stddev_Samp_Fields>;
  sum?: Maybe<Journal_Kinds_Sum_Fields>;
  var_pop?: Maybe<Journal_Kinds_Var_Pop_Fields>;
  var_samp?: Maybe<Journal_Kinds_Var_Samp_Fields>;
  variance?: Maybe<Journal_Kinds_Variance_Fields>;
};


/** aggregate fields of "journal_kinds" */
export type Journal_Kinds_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Journal_Kinds_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Journal_Kinds_Avg_Fields = {
  __typename?: 'journal_kinds_avg_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "journal_kinds". All fields are combined with a logical 'AND'. */
export type Journal_Kinds_Bool_Exp = {
  _and?: InputMaybe<Array<Journal_Kinds_Bool_Exp>>;
  _not?: InputMaybe<Journal_Kinds_Bool_Exp>;
  _or?: InputMaybe<Array<Journal_Kinds_Bool_Exp>>;
  color?: InputMaybe<String_Comparison_Exp>;
  entries?: InputMaybe<Journal_Entries_Bool_Exp>;
  entries_aggregate?: InputMaybe<Journal_Entries_Aggregate_Bool_Exp>;
  has_severity?: InputMaybe<Boolean_Comparison_Exp>;
  icon?: InputMaybe<String_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
  value?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "journal_kinds" */
export enum Journal_Kinds_Constraint {
  /** unique or primary key constraint on columns "value" */
  JournalKindsPkey = 'journal_kinds_pkey',
  /** unique or primary key constraint on columns "sort_order" */
  JournalKindsSortOrderKey = 'journal_kinds_sort_order_key'
}

/** input type for incrementing numeric columns in table "journal_kinds" */
export type Journal_Kinds_Inc_Input = {
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "journal_kinds" */
export type Journal_Kinds_Insert_Input = {
  color?: InputMaybe<Scalars['String']['input']>;
  entries?: InputMaybe<Journal_Entries_Arr_Rel_Insert_Input>;
  has_severity?: InputMaybe<Scalars['Boolean']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Journal_Kinds_Max_Fields = {
  __typename?: 'journal_kinds_max_fields';
  color?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Journal_Kinds_Min_Fields = {
  __typename?: 'journal_kinds_min_fields';
  color?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "journal_kinds" */
export type Journal_Kinds_Mutation_Response = {
  __typename?: 'journal_kinds_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Journal_Kinds>;
};

/** input type for inserting object relation for remote table "journal_kinds" */
export type Journal_Kinds_Obj_Rel_Insert_Input = {
  data: Journal_Kinds_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Journal_Kinds_On_Conflict>;
};

/** on_conflict condition type for table "journal_kinds" */
export type Journal_Kinds_On_Conflict = {
  constraint: Journal_Kinds_Constraint;
  update_columns?: Array<Journal_Kinds_Update_Column>;
  where?: InputMaybe<Journal_Kinds_Bool_Exp>;
};

/** Ordering options when selecting data from "journal_kinds". */
export type Journal_Kinds_Order_By = {
  color?: InputMaybe<Order_By>;
  entries_aggregate?: InputMaybe<Journal_Entries_Aggregate_Order_By>;
  has_severity?: InputMaybe<Order_By>;
  icon?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
  value?: InputMaybe<Order_By>;
};

/** primary key columns input for table: journal_kinds */
export type Journal_Kinds_Pk_Columns_Input = {
  value: Scalars['String']['input'];
};

/** select columns of table "journal_kinds" */
export enum Journal_Kinds_Select_Column {
  /** column name */
  Color = 'color',
  /** column name */
  HasSeverity = 'has_severity',
  /** column name */
  Icon = 'icon',
  /** column name */
  Label = 'label',
  /** column name */
  SortOrder = 'sort_order',
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "journal_kinds" */
export type Journal_Kinds_Set_Input = {
  color?: InputMaybe<Scalars['String']['input']>;
  has_severity?: InputMaybe<Scalars['Boolean']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Journal_Kinds_Stddev_Fields = {
  __typename?: 'journal_kinds_stddev_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Journal_Kinds_Stddev_Pop_Fields = {
  __typename?: 'journal_kinds_stddev_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Journal_Kinds_Stddev_Samp_Fields = {
  __typename?: 'journal_kinds_stddev_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "journal_kinds" */
export type Journal_Kinds_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Journal_Kinds_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Journal_Kinds_Stream_Cursor_Value_Input = {
  color?: InputMaybe<Scalars['String']['input']>;
  has_severity?: InputMaybe<Scalars['Boolean']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Journal_Kinds_Sum_Fields = {
  __typename?: 'journal_kinds_sum_fields';
  sort_order?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "journal_kinds" */
export enum Journal_Kinds_Update_Column {
  /** column name */
  Color = 'color',
  /** column name */
  HasSeverity = 'has_severity',
  /** column name */
  Icon = 'icon',
  /** column name */
  Label = 'label',
  /** column name */
  SortOrder = 'sort_order',
  /** column name */
  Value = 'value'
}

export type Journal_Kinds_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Journal_Kinds_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Journal_Kinds_Set_Input>;
  /** filter the rows which have to be updated */
  where: Journal_Kinds_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Journal_Kinds_Var_Pop_Fields = {
  __typename?: 'journal_kinds_var_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Journal_Kinds_Var_Samp_Fields = {
  __typename?: 'journal_kinds_var_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Journal_Kinds_Variance_Fields = {
  __typename?: 'journal_kinds_variance_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

export type Jsonb_Cast_Exp = {
  String?: InputMaybe<String_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type Jsonb_Comparison_Exp = {
  _cast?: InputMaybe<Jsonb_Cast_Exp>;
  /** is the column contained in the given json value */
  _contained_in?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the column contain the given json value at the top level */
  _contains?: InputMaybe<Scalars['jsonb']['input']>;
  _eq?: InputMaybe<Scalars['jsonb']['input']>;
  _gt?: InputMaybe<Scalars['jsonb']['input']>;
  _gte?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the string exist as a top-level key in the column */
  _has_key?: InputMaybe<Scalars['String']['input']>;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: InputMaybe<Array<Scalars['String']['input']>>;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the jsonpath return any item for the specified JSON value */
  _jsonb_path_exists?: InputMaybe<Scalars['String']['input']>;
  /** does the jsonpath predicate check return true for the specified JSON value */
  _jsonb_path_match?: InputMaybe<Scalars['String']['input']>;
  _lt?: InputMaybe<Scalars['jsonb']['input']>;
  _lte?: InputMaybe<Scalars['jsonb']['input']>;
  _neq?: InputMaybe<Scalars['jsonb']['input']>;
  _nin?: InputMaybe<Array<Scalars['jsonb']['input']>>;
};

/** mutation root */
export type Mutation_Root = {
  __typename?: 'mutation_root';
  /** delete single row from the table: "auth.oauth2_auth_requests" */
  deleteAuthOauth2AuthRequest?: Maybe<AuthOauth2AuthRequests>;
  /** delete data from the table: "auth.oauth2_auth_requests" */
  deleteAuthOauth2AuthRequests?: Maybe<AuthOauth2AuthRequests_Mutation_Response>;
  /** delete single row from the table: "auth.oauth2_authorization_codes" */
  deleteAuthOauth2AuthorizationCode?: Maybe<AuthOauth2AuthorizationCodes>;
  /** delete data from the table: "auth.oauth2_authorization_codes" */
  deleteAuthOauth2AuthorizationCodes?: Maybe<AuthOauth2AuthorizationCodes_Mutation_Response>;
  /** delete single row from the table: "auth.oauth2_clients" */
  deleteAuthOauth2Client?: Maybe<AuthOauth2Clients>;
  /** delete data from the table: "auth.oauth2_clients" */
  deleteAuthOauth2Clients?: Maybe<AuthOauth2Clients_Mutation_Response>;
  /** delete single row from the table: "auth.oauth2_refresh_tokens" */
  deleteAuthOauth2RefreshToken?: Maybe<AuthOauth2RefreshTokens>;
  /** delete data from the table: "auth.oauth2_refresh_tokens" */
  deleteAuthOauth2RefreshTokens?: Maybe<AuthOauth2RefreshTokens_Mutation_Response>;
  /** delete single row from the table: "auth.providers" */
  deleteAuthProvider?: Maybe<AuthProviders>;
  /** delete single row from the table: "auth.provider_requests" */
  deleteAuthProviderRequest?: Maybe<AuthProviderRequests>;
  /** delete data from the table: "auth.provider_requests" */
  deleteAuthProviderRequests?: Maybe<AuthProviderRequests_Mutation_Response>;
  /** delete data from the table: "auth.providers" */
  deleteAuthProviders?: Maybe<AuthProviders_Mutation_Response>;
  /** delete single row from the table: "auth.refresh_tokens" */
  deleteAuthRefreshToken?: Maybe<AuthRefreshTokens>;
  /** delete single row from the table: "auth.refresh_token_types" */
  deleteAuthRefreshTokenType?: Maybe<AuthRefreshTokenTypes>;
  /** delete data from the table: "auth.refresh_token_types" */
  deleteAuthRefreshTokenTypes?: Maybe<AuthRefreshTokenTypes_Mutation_Response>;
  /** delete data from the table: "auth.refresh_tokens" */
  deleteAuthRefreshTokens?: Maybe<AuthRefreshTokens_Mutation_Response>;
  /** delete single row from the table: "auth.roles" */
  deleteAuthRole?: Maybe<AuthRoles>;
  /** delete data from the table: "auth.roles" */
  deleteAuthRoles?: Maybe<AuthRoles_Mutation_Response>;
  /** delete single row from the table: "auth.user_providers" */
  deleteAuthUserProvider?: Maybe<AuthUserProviders>;
  /** delete data from the table: "auth.user_providers" */
  deleteAuthUserProviders?: Maybe<AuthUserProviders_Mutation_Response>;
  /** delete single row from the table: "auth.user_roles" */
  deleteAuthUserRole?: Maybe<AuthUserRoles>;
  /** delete data from the table: "auth.user_roles" */
  deleteAuthUserRoles?: Maybe<AuthUserRoles_Mutation_Response>;
  /** delete single row from the table: "auth.user_security_keys" */
  deleteAuthUserSecurityKey?: Maybe<AuthUserSecurityKeys>;
  /** delete data from the table: "auth.user_security_keys" */
  deleteAuthUserSecurityKeys?: Maybe<AuthUserSecurityKeys_Mutation_Response>;
  /** delete single row from the table: "storage.buckets" */
  deleteBucket?: Maybe<Buckets>;
  /** delete data from the table: "storage.buckets" */
  deleteBuckets?: Maybe<Buckets_Mutation_Response>;
  /** delete single row from the table: "storage.files" */
  deleteFile?: Maybe<Files>;
  /** delete data from the table: "storage.files" */
  deleteFiles?: Maybe<Files_Mutation_Response>;
  /** delete single row from the table: "auth.users" */
  deleteUser?: Maybe<Users>;
  /** delete data from the table: "auth.users" */
  deleteUsers?: Maybe<Users_Mutation_Response>;
  /** delete single row from the table: "storage.virus" */
  deleteVirus?: Maybe<Virus>;
  /** delete data from the table: "storage.virus" */
  deleteViruses?: Maybe<Virus_Mutation_Response>;
  /** delete data from the table: "activities" */
  delete_activities?: Maybe<Activities_Mutation_Response>;
  /** delete single row from the table: "activities" */
  delete_activities_by_pk?: Maybe<Activities>;
  /** delete data from the table: "activity_samples" */
  delete_activity_samples?: Maybe<Activity_Samples_Mutation_Response>;
  /** delete single row from the table: "activity_samples" */
  delete_activity_samples_by_pk?: Maybe<Activity_Samples>;
  /** delete data from the table: "activity_streams" */
  delete_activity_streams?: Maybe<Activity_Streams_Mutation_Response>;
  /** delete single row from the table: "activity_streams" */
  delete_activity_streams_by_pk?: Maybe<Activity_Streams>;
  /** delete data from the table: "auth.pkce_authorization_codes" */
  delete_auth_pkce_authorization_codes?: Maybe<Auth_Pkce_Authorization_Codes_Mutation_Response>;
  /** delete single row from the table: "auth.pkce_authorization_codes" */
  delete_auth_pkce_authorization_codes_by_pk?: Maybe<Auth_Pkce_Authorization_Codes>;
  /** delete data from the table: "daily_hrv" */
  delete_daily_hrv?: Maybe<Daily_Hrv_Mutation_Response>;
  /** delete single row from the table: "daily_hrv" */
  delete_daily_hrv_by_pk?: Maybe<Daily_Hrv>;
  /** delete data from the table: "day_plans" */
  delete_day_plans?: Maybe<Day_Plans_Mutation_Response>;
  /** delete single row from the table: "day_plans" */
  delete_day_plans_by_pk?: Maybe<Day_Plans>;
  /** delete data from the table: "exercises" */
  delete_exercises?: Maybe<Exercises_Mutation_Response>;
  /** delete single row from the table: "exercises" */
  delete_exercises_by_pk?: Maybe<Exercises>;
  /** delete data from the table: "journal_entries" */
  delete_journal_entries?: Maybe<Journal_Entries_Mutation_Response>;
  /** delete single row from the table: "journal_entries" */
  delete_journal_entries_by_pk?: Maybe<Journal_Entries>;
  /** delete data from the table: "journal_kinds" */
  delete_journal_kinds?: Maybe<Journal_Kinds_Mutation_Response>;
  /** delete single row from the table: "journal_kinds" */
  delete_journal_kinds_by_pk?: Maybe<Journal_Kinds>;
  /** delete data from the table: "races" */
  delete_races?: Maybe<Races_Mutation_Response>;
  /** delete single row from the table: "races" */
  delete_races_by_pk?: Maybe<Races>;
  /** delete data from the table: "seasons" */
  delete_seasons?: Maybe<Seasons_Mutation_Response>;
  /** delete single row from the table: "seasons" */
  delete_seasons_by_pk?: Maybe<Seasons>;
  /** delete data from the table: "segment_efforts" */
  delete_segment_efforts?: Maybe<Segment_Efforts_Mutation_Response>;
  /** delete single row from the table: "segment_efforts" */
  delete_segment_efforts_by_pk?: Maybe<Segment_Efforts>;
  /** delete data from the table: "segments" */
  delete_segments?: Maybe<Segments_Mutation_Response>;
  /** delete single row from the table: "segments" */
  delete_segments_by_pk?: Maybe<Segments>;
  /** delete data from the table: "shoes" */
  delete_shoes?: Maybe<Shoes_Mutation_Response>;
  /** delete single row from the table: "shoes" */
  delete_shoes_by_pk?: Maybe<Shoes>;
  /** delete data from the table: "sleep" */
  delete_sleep?: Maybe<Sleep_Mutation_Response>;
  /** delete single row from the table: "sleep" */
  delete_sleep_by_pk?: Maybe<Sleep>;
  /** delete data from the table: "sports" */
  delete_sports?: Maybe<Sports_Mutation_Response>;
  /** delete single row from the table: "sports" */
  delete_sports_by_pk?: Maybe<Sports>;
  /** delete data from the table: "training_blocks" */
  delete_training_blocks?: Maybe<Training_Blocks_Mutation_Response>;
  /** delete single row from the table: "training_blocks" */
  delete_training_blocks_by_pk?: Maybe<Training_Blocks>;
  /** delete data from the table: "training_periods" */
  delete_training_periods?: Maybe<Training_Periods_Mutation_Response>;
  /** delete single row from the table: "training_periods" */
  delete_training_periods_by_pk?: Maybe<Training_Periods>;
  /** delete data from the table: "training_readiness" */
  delete_training_readiness?: Maybe<Training_Readiness_Mutation_Response>;
  /** delete single row from the table: "training_readiness" */
  delete_training_readiness_by_pk?: Maybe<Training_Readiness>;
  /** delete data from the table: "training_weeks" */
  delete_training_weeks?: Maybe<Training_Weeks_Mutation_Response>;
  /** delete single row from the table: "training_weeks" */
  delete_training_weeks_by_pk?: Maybe<Training_Weeks>;
  /** delete data from the table: "week_notes" */
  delete_week_notes?: Maybe<Week_Notes_Mutation_Response>;
  /** delete single row from the table: "week_notes" */
  delete_week_notes_by_pk?: Maybe<Week_Notes>;
  /** delete data from the table: "week_objectives" */
  delete_week_objectives?: Maybe<Week_Objectives_Mutation_Response>;
  /** delete single row from the table: "week_objectives" */
  delete_week_objectives_by_pk?: Maybe<Week_Objectives>;
  /** insert a single row into the table: "auth.oauth2_auth_requests" */
  insertAuthOauth2AuthRequest?: Maybe<AuthOauth2AuthRequests>;
  /** insert data into the table: "auth.oauth2_auth_requests" */
  insertAuthOauth2AuthRequests?: Maybe<AuthOauth2AuthRequests_Mutation_Response>;
  /** insert a single row into the table: "auth.oauth2_authorization_codes" */
  insertAuthOauth2AuthorizationCode?: Maybe<AuthOauth2AuthorizationCodes>;
  /** insert data into the table: "auth.oauth2_authorization_codes" */
  insertAuthOauth2AuthorizationCodes?: Maybe<AuthOauth2AuthorizationCodes_Mutation_Response>;
  /** insert a single row into the table: "auth.oauth2_clients" */
  insertAuthOauth2Client?: Maybe<AuthOauth2Clients>;
  /** insert data into the table: "auth.oauth2_clients" */
  insertAuthOauth2Clients?: Maybe<AuthOauth2Clients_Mutation_Response>;
  /** insert a single row into the table: "auth.oauth2_refresh_tokens" */
  insertAuthOauth2RefreshToken?: Maybe<AuthOauth2RefreshTokens>;
  /** insert data into the table: "auth.oauth2_refresh_tokens" */
  insertAuthOauth2RefreshTokens?: Maybe<AuthOauth2RefreshTokens_Mutation_Response>;
  /** insert a single row into the table: "auth.providers" */
  insertAuthProvider?: Maybe<AuthProviders>;
  /** insert a single row into the table: "auth.provider_requests" */
  insertAuthProviderRequest?: Maybe<AuthProviderRequests>;
  /** insert data into the table: "auth.provider_requests" */
  insertAuthProviderRequests?: Maybe<AuthProviderRequests_Mutation_Response>;
  /** insert data into the table: "auth.providers" */
  insertAuthProviders?: Maybe<AuthProviders_Mutation_Response>;
  /** insert a single row into the table: "auth.refresh_tokens" */
  insertAuthRefreshToken?: Maybe<AuthRefreshTokens>;
  /** insert a single row into the table: "auth.refresh_token_types" */
  insertAuthRefreshTokenType?: Maybe<AuthRefreshTokenTypes>;
  /** insert data into the table: "auth.refresh_token_types" */
  insertAuthRefreshTokenTypes?: Maybe<AuthRefreshTokenTypes_Mutation_Response>;
  /** insert data into the table: "auth.refresh_tokens" */
  insertAuthRefreshTokens?: Maybe<AuthRefreshTokens_Mutation_Response>;
  /** insert a single row into the table: "auth.roles" */
  insertAuthRole?: Maybe<AuthRoles>;
  /** insert data into the table: "auth.roles" */
  insertAuthRoles?: Maybe<AuthRoles_Mutation_Response>;
  /** insert a single row into the table: "auth.user_providers" */
  insertAuthUserProvider?: Maybe<AuthUserProviders>;
  /** insert data into the table: "auth.user_providers" */
  insertAuthUserProviders?: Maybe<AuthUserProviders_Mutation_Response>;
  /** insert a single row into the table: "auth.user_roles" */
  insertAuthUserRole?: Maybe<AuthUserRoles>;
  /** insert data into the table: "auth.user_roles" */
  insertAuthUserRoles?: Maybe<AuthUserRoles_Mutation_Response>;
  /** insert a single row into the table: "auth.user_security_keys" */
  insertAuthUserSecurityKey?: Maybe<AuthUserSecurityKeys>;
  /** insert data into the table: "auth.user_security_keys" */
  insertAuthUserSecurityKeys?: Maybe<AuthUserSecurityKeys_Mutation_Response>;
  /** insert a single row into the table: "storage.buckets" */
  insertBucket?: Maybe<Buckets>;
  /** insert data into the table: "storage.buckets" */
  insertBuckets?: Maybe<Buckets_Mutation_Response>;
  /** insert a single row into the table: "storage.files" */
  insertFile?: Maybe<Files>;
  /** insert data into the table: "storage.files" */
  insertFiles?: Maybe<Files_Mutation_Response>;
  /** insert a single row into the table: "auth.users" */
  insertUser?: Maybe<Users>;
  /** insert data into the table: "auth.users" */
  insertUsers?: Maybe<Users_Mutation_Response>;
  /** insert a single row into the table: "storage.virus" */
  insertVirus?: Maybe<Virus>;
  /** insert data into the table: "storage.virus" */
  insertViruses?: Maybe<Virus_Mutation_Response>;
  /** insert data into the table: "activities" */
  insert_activities?: Maybe<Activities_Mutation_Response>;
  /** insert a single row into the table: "activities" */
  insert_activities_one?: Maybe<Activities>;
  /** insert data into the table: "activity_samples" */
  insert_activity_samples?: Maybe<Activity_Samples_Mutation_Response>;
  /** insert a single row into the table: "activity_samples" */
  insert_activity_samples_one?: Maybe<Activity_Samples>;
  /** insert data into the table: "activity_streams" */
  insert_activity_streams?: Maybe<Activity_Streams_Mutation_Response>;
  /** insert a single row into the table: "activity_streams" */
  insert_activity_streams_one?: Maybe<Activity_Streams>;
  /** insert data into the table: "auth.pkce_authorization_codes" */
  insert_auth_pkce_authorization_codes?: Maybe<Auth_Pkce_Authorization_Codes_Mutation_Response>;
  /** insert a single row into the table: "auth.pkce_authorization_codes" */
  insert_auth_pkce_authorization_codes_one?: Maybe<Auth_Pkce_Authorization_Codes>;
  /** insert data into the table: "daily_hrv" */
  insert_daily_hrv?: Maybe<Daily_Hrv_Mutation_Response>;
  /** insert a single row into the table: "daily_hrv" */
  insert_daily_hrv_one?: Maybe<Daily_Hrv>;
  /** insert data into the table: "day_plans" */
  insert_day_plans?: Maybe<Day_Plans_Mutation_Response>;
  /** insert a single row into the table: "day_plans" */
  insert_day_plans_one?: Maybe<Day_Plans>;
  /** insert data into the table: "exercises" */
  insert_exercises?: Maybe<Exercises_Mutation_Response>;
  /** insert a single row into the table: "exercises" */
  insert_exercises_one?: Maybe<Exercises>;
  /** insert data into the table: "journal_entries" */
  insert_journal_entries?: Maybe<Journal_Entries_Mutation_Response>;
  /** insert a single row into the table: "journal_entries" */
  insert_journal_entries_one?: Maybe<Journal_Entries>;
  /** insert data into the table: "journal_kinds" */
  insert_journal_kinds?: Maybe<Journal_Kinds_Mutation_Response>;
  /** insert a single row into the table: "journal_kinds" */
  insert_journal_kinds_one?: Maybe<Journal_Kinds>;
  /** insert data into the table: "races" */
  insert_races?: Maybe<Races_Mutation_Response>;
  /** insert a single row into the table: "races" */
  insert_races_one?: Maybe<Races>;
  /** insert data into the table: "seasons" */
  insert_seasons?: Maybe<Seasons_Mutation_Response>;
  /** insert a single row into the table: "seasons" */
  insert_seasons_one?: Maybe<Seasons>;
  /** insert data into the table: "segment_efforts" */
  insert_segment_efforts?: Maybe<Segment_Efforts_Mutation_Response>;
  /** insert a single row into the table: "segment_efforts" */
  insert_segment_efforts_one?: Maybe<Segment_Efforts>;
  /** insert data into the table: "segments" */
  insert_segments?: Maybe<Segments_Mutation_Response>;
  /** insert a single row into the table: "segments" */
  insert_segments_one?: Maybe<Segments>;
  /** insert data into the table: "shoes" */
  insert_shoes?: Maybe<Shoes_Mutation_Response>;
  /** insert a single row into the table: "shoes" */
  insert_shoes_one?: Maybe<Shoes>;
  /** insert data into the table: "sleep" */
  insert_sleep?: Maybe<Sleep_Mutation_Response>;
  /** insert a single row into the table: "sleep" */
  insert_sleep_one?: Maybe<Sleep>;
  /** insert data into the table: "sports" */
  insert_sports?: Maybe<Sports_Mutation_Response>;
  /** insert a single row into the table: "sports" */
  insert_sports_one?: Maybe<Sports>;
  /** insert data into the table: "training_blocks" */
  insert_training_blocks?: Maybe<Training_Blocks_Mutation_Response>;
  /** insert a single row into the table: "training_blocks" */
  insert_training_blocks_one?: Maybe<Training_Blocks>;
  /** insert data into the table: "training_periods" */
  insert_training_periods?: Maybe<Training_Periods_Mutation_Response>;
  /** insert a single row into the table: "training_periods" */
  insert_training_periods_one?: Maybe<Training_Periods>;
  /** insert data into the table: "training_readiness" */
  insert_training_readiness?: Maybe<Training_Readiness_Mutation_Response>;
  /** insert a single row into the table: "training_readiness" */
  insert_training_readiness_one?: Maybe<Training_Readiness>;
  /** insert data into the table: "training_weeks" */
  insert_training_weeks?: Maybe<Training_Weeks_Mutation_Response>;
  /** insert a single row into the table: "training_weeks" */
  insert_training_weeks_one?: Maybe<Training_Weeks>;
  /** insert data into the table: "week_notes" */
  insert_week_notes?: Maybe<Week_Notes_Mutation_Response>;
  /** insert a single row into the table: "week_notes" */
  insert_week_notes_one?: Maybe<Week_Notes>;
  /** insert data into the table: "week_objectives" */
  insert_week_objectives?: Maybe<Week_Objectives_Mutation_Response>;
  /** insert a single row into the table: "week_objectives" */
  insert_week_objectives_one?: Maybe<Week_Objectives>;
  /** execute VOLATILE function "save_segment" which returns "segments" */
  save_segment: Array<Segments>;
  /** update single row of the table: "auth.oauth2_auth_requests" */
  updateAuthOauth2AuthRequest?: Maybe<AuthOauth2AuthRequests>;
  /** update data of the table: "auth.oauth2_auth_requests" */
  updateAuthOauth2AuthRequests?: Maybe<AuthOauth2AuthRequests_Mutation_Response>;
  /** update single row of the table: "auth.oauth2_authorization_codes" */
  updateAuthOauth2AuthorizationCode?: Maybe<AuthOauth2AuthorizationCodes>;
  /** update data of the table: "auth.oauth2_authorization_codes" */
  updateAuthOauth2AuthorizationCodes?: Maybe<AuthOauth2AuthorizationCodes_Mutation_Response>;
  /** update single row of the table: "auth.oauth2_clients" */
  updateAuthOauth2Client?: Maybe<AuthOauth2Clients>;
  /** update data of the table: "auth.oauth2_clients" */
  updateAuthOauth2Clients?: Maybe<AuthOauth2Clients_Mutation_Response>;
  /** update single row of the table: "auth.oauth2_refresh_tokens" */
  updateAuthOauth2RefreshToken?: Maybe<AuthOauth2RefreshTokens>;
  /** update data of the table: "auth.oauth2_refresh_tokens" */
  updateAuthOauth2RefreshTokens?: Maybe<AuthOauth2RefreshTokens_Mutation_Response>;
  /** update single row of the table: "auth.providers" */
  updateAuthProvider?: Maybe<AuthProviders>;
  /** update single row of the table: "auth.provider_requests" */
  updateAuthProviderRequest?: Maybe<AuthProviderRequests>;
  /** update data of the table: "auth.provider_requests" */
  updateAuthProviderRequests?: Maybe<AuthProviderRequests_Mutation_Response>;
  /** update data of the table: "auth.providers" */
  updateAuthProviders?: Maybe<AuthProviders_Mutation_Response>;
  /** update single row of the table: "auth.refresh_tokens" */
  updateAuthRefreshToken?: Maybe<AuthRefreshTokens>;
  /** update single row of the table: "auth.refresh_token_types" */
  updateAuthRefreshTokenType?: Maybe<AuthRefreshTokenTypes>;
  /** update data of the table: "auth.refresh_token_types" */
  updateAuthRefreshTokenTypes?: Maybe<AuthRefreshTokenTypes_Mutation_Response>;
  /** update data of the table: "auth.refresh_tokens" */
  updateAuthRefreshTokens?: Maybe<AuthRefreshTokens_Mutation_Response>;
  /** update single row of the table: "auth.roles" */
  updateAuthRole?: Maybe<AuthRoles>;
  /** update data of the table: "auth.roles" */
  updateAuthRoles?: Maybe<AuthRoles_Mutation_Response>;
  /** update single row of the table: "auth.user_providers" */
  updateAuthUserProvider?: Maybe<AuthUserProviders>;
  /** update data of the table: "auth.user_providers" */
  updateAuthUserProviders?: Maybe<AuthUserProviders_Mutation_Response>;
  /** update single row of the table: "auth.user_roles" */
  updateAuthUserRole?: Maybe<AuthUserRoles>;
  /** update data of the table: "auth.user_roles" */
  updateAuthUserRoles?: Maybe<AuthUserRoles_Mutation_Response>;
  /** update single row of the table: "auth.user_security_keys" */
  updateAuthUserSecurityKey?: Maybe<AuthUserSecurityKeys>;
  /** update data of the table: "auth.user_security_keys" */
  updateAuthUserSecurityKeys?: Maybe<AuthUserSecurityKeys_Mutation_Response>;
  /** update single row of the table: "storage.buckets" */
  updateBucket?: Maybe<Buckets>;
  /** update data of the table: "storage.buckets" */
  updateBuckets?: Maybe<Buckets_Mutation_Response>;
  /** update single row of the table: "storage.files" */
  updateFile?: Maybe<Files>;
  /** update data of the table: "storage.files" */
  updateFiles?: Maybe<Files_Mutation_Response>;
  /** update single row of the table: "auth.users" */
  updateUser?: Maybe<Users>;
  /** update data of the table: "auth.users" */
  updateUsers?: Maybe<Users_Mutation_Response>;
  /** update single row of the table: "storage.virus" */
  updateVirus?: Maybe<Virus>;
  /** update data of the table: "storage.virus" */
  updateViruses?: Maybe<Virus_Mutation_Response>;
  /** update data of the table: "activities" */
  update_activities?: Maybe<Activities_Mutation_Response>;
  /** update single row of the table: "activities" */
  update_activities_by_pk?: Maybe<Activities>;
  /** update multiples rows of table: "activities" */
  update_activities_many?: Maybe<Array<Maybe<Activities_Mutation_Response>>>;
  /** update data of the table: "activity_samples" */
  update_activity_samples?: Maybe<Activity_Samples_Mutation_Response>;
  /** update single row of the table: "activity_samples" */
  update_activity_samples_by_pk?: Maybe<Activity_Samples>;
  /** update multiples rows of table: "activity_samples" */
  update_activity_samples_many?: Maybe<Array<Maybe<Activity_Samples_Mutation_Response>>>;
  /** update data of the table: "activity_streams" */
  update_activity_streams?: Maybe<Activity_Streams_Mutation_Response>;
  /** update single row of the table: "activity_streams" */
  update_activity_streams_by_pk?: Maybe<Activity_Streams>;
  /** update multiples rows of table: "activity_streams" */
  update_activity_streams_many?: Maybe<Array<Maybe<Activity_Streams_Mutation_Response>>>;
  /** update multiples rows of table: "auth.oauth2_auth_requests" */
  update_authOauth2AuthRequests_many?: Maybe<Array<Maybe<AuthOauth2AuthRequests_Mutation_Response>>>;
  /** update multiples rows of table: "auth.oauth2_authorization_codes" */
  update_authOauth2AuthorizationCodes_many?: Maybe<Array<Maybe<AuthOauth2AuthorizationCodes_Mutation_Response>>>;
  /** update multiples rows of table: "auth.oauth2_clients" */
  update_authOauth2Clients_many?: Maybe<Array<Maybe<AuthOauth2Clients_Mutation_Response>>>;
  /** update multiples rows of table: "auth.oauth2_refresh_tokens" */
  update_authOauth2RefreshTokens_many?: Maybe<Array<Maybe<AuthOauth2RefreshTokens_Mutation_Response>>>;
  /** update multiples rows of table: "auth.provider_requests" */
  update_authProviderRequests_many?: Maybe<Array<Maybe<AuthProviderRequests_Mutation_Response>>>;
  /** update multiples rows of table: "auth.providers" */
  update_authProviders_many?: Maybe<Array<Maybe<AuthProviders_Mutation_Response>>>;
  /** update multiples rows of table: "auth.refresh_token_types" */
  update_authRefreshTokenTypes_many?: Maybe<Array<Maybe<AuthRefreshTokenTypes_Mutation_Response>>>;
  /** update multiples rows of table: "auth.refresh_tokens" */
  update_authRefreshTokens_many?: Maybe<Array<Maybe<AuthRefreshTokens_Mutation_Response>>>;
  /** update multiples rows of table: "auth.roles" */
  update_authRoles_many?: Maybe<Array<Maybe<AuthRoles_Mutation_Response>>>;
  /** update multiples rows of table: "auth.user_providers" */
  update_authUserProviders_many?: Maybe<Array<Maybe<AuthUserProviders_Mutation_Response>>>;
  /** update multiples rows of table: "auth.user_roles" */
  update_authUserRoles_many?: Maybe<Array<Maybe<AuthUserRoles_Mutation_Response>>>;
  /** update multiples rows of table: "auth.user_security_keys" */
  update_authUserSecurityKeys_many?: Maybe<Array<Maybe<AuthUserSecurityKeys_Mutation_Response>>>;
  /** update data of the table: "auth.pkce_authorization_codes" */
  update_auth_pkce_authorization_codes?: Maybe<Auth_Pkce_Authorization_Codes_Mutation_Response>;
  /** update single row of the table: "auth.pkce_authorization_codes" */
  update_auth_pkce_authorization_codes_by_pk?: Maybe<Auth_Pkce_Authorization_Codes>;
  /** update multiples rows of table: "auth.pkce_authorization_codes" */
  update_auth_pkce_authorization_codes_many?: Maybe<Array<Maybe<Auth_Pkce_Authorization_Codes_Mutation_Response>>>;
  /** update multiples rows of table: "storage.buckets" */
  update_buckets_many?: Maybe<Array<Maybe<Buckets_Mutation_Response>>>;
  /** update data of the table: "daily_hrv" */
  update_daily_hrv?: Maybe<Daily_Hrv_Mutation_Response>;
  /** update single row of the table: "daily_hrv" */
  update_daily_hrv_by_pk?: Maybe<Daily_Hrv>;
  /** update multiples rows of table: "daily_hrv" */
  update_daily_hrv_many?: Maybe<Array<Maybe<Daily_Hrv_Mutation_Response>>>;
  /** update data of the table: "day_plans" */
  update_day_plans?: Maybe<Day_Plans_Mutation_Response>;
  /** update single row of the table: "day_plans" */
  update_day_plans_by_pk?: Maybe<Day_Plans>;
  /** update multiples rows of table: "day_plans" */
  update_day_plans_many?: Maybe<Array<Maybe<Day_Plans_Mutation_Response>>>;
  /** update data of the table: "exercises" */
  update_exercises?: Maybe<Exercises_Mutation_Response>;
  /** update single row of the table: "exercises" */
  update_exercises_by_pk?: Maybe<Exercises>;
  /** update multiples rows of table: "exercises" */
  update_exercises_many?: Maybe<Array<Maybe<Exercises_Mutation_Response>>>;
  /** update multiples rows of table: "storage.files" */
  update_files_many?: Maybe<Array<Maybe<Files_Mutation_Response>>>;
  /** update data of the table: "journal_entries" */
  update_journal_entries?: Maybe<Journal_Entries_Mutation_Response>;
  /** update single row of the table: "journal_entries" */
  update_journal_entries_by_pk?: Maybe<Journal_Entries>;
  /** update multiples rows of table: "journal_entries" */
  update_journal_entries_many?: Maybe<Array<Maybe<Journal_Entries_Mutation_Response>>>;
  /** update data of the table: "journal_kinds" */
  update_journal_kinds?: Maybe<Journal_Kinds_Mutation_Response>;
  /** update single row of the table: "journal_kinds" */
  update_journal_kinds_by_pk?: Maybe<Journal_Kinds>;
  /** update multiples rows of table: "journal_kinds" */
  update_journal_kinds_many?: Maybe<Array<Maybe<Journal_Kinds_Mutation_Response>>>;
  /** update data of the table: "races" */
  update_races?: Maybe<Races_Mutation_Response>;
  /** update single row of the table: "races" */
  update_races_by_pk?: Maybe<Races>;
  /** update multiples rows of table: "races" */
  update_races_many?: Maybe<Array<Maybe<Races_Mutation_Response>>>;
  /** update data of the table: "seasons" */
  update_seasons?: Maybe<Seasons_Mutation_Response>;
  /** update single row of the table: "seasons" */
  update_seasons_by_pk?: Maybe<Seasons>;
  /** update multiples rows of table: "seasons" */
  update_seasons_many?: Maybe<Array<Maybe<Seasons_Mutation_Response>>>;
  /** update data of the table: "segment_efforts" */
  update_segment_efforts?: Maybe<Segment_Efforts_Mutation_Response>;
  /** update single row of the table: "segment_efforts" */
  update_segment_efforts_by_pk?: Maybe<Segment_Efforts>;
  /** update multiples rows of table: "segment_efforts" */
  update_segment_efforts_many?: Maybe<Array<Maybe<Segment_Efforts_Mutation_Response>>>;
  /** update data of the table: "segments" */
  update_segments?: Maybe<Segments_Mutation_Response>;
  /** update single row of the table: "segments" */
  update_segments_by_pk?: Maybe<Segments>;
  /** update multiples rows of table: "segments" */
  update_segments_many?: Maybe<Array<Maybe<Segments_Mutation_Response>>>;
  /** update data of the table: "shoes" */
  update_shoes?: Maybe<Shoes_Mutation_Response>;
  /** update single row of the table: "shoes" */
  update_shoes_by_pk?: Maybe<Shoes>;
  /** update multiples rows of table: "shoes" */
  update_shoes_many?: Maybe<Array<Maybe<Shoes_Mutation_Response>>>;
  /** update data of the table: "sleep" */
  update_sleep?: Maybe<Sleep_Mutation_Response>;
  /** update single row of the table: "sleep" */
  update_sleep_by_pk?: Maybe<Sleep>;
  /** update multiples rows of table: "sleep" */
  update_sleep_many?: Maybe<Array<Maybe<Sleep_Mutation_Response>>>;
  /** update data of the table: "sports" */
  update_sports?: Maybe<Sports_Mutation_Response>;
  /** update single row of the table: "sports" */
  update_sports_by_pk?: Maybe<Sports>;
  /** update multiples rows of table: "sports" */
  update_sports_many?: Maybe<Array<Maybe<Sports_Mutation_Response>>>;
  /** update data of the table: "training_blocks" */
  update_training_blocks?: Maybe<Training_Blocks_Mutation_Response>;
  /** update single row of the table: "training_blocks" */
  update_training_blocks_by_pk?: Maybe<Training_Blocks>;
  /** update multiples rows of table: "training_blocks" */
  update_training_blocks_many?: Maybe<Array<Maybe<Training_Blocks_Mutation_Response>>>;
  /** update data of the table: "training_periods" */
  update_training_periods?: Maybe<Training_Periods_Mutation_Response>;
  /** update single row of the table: "training_periods" */
  update_training_periods_by_pk?: Maybe<Training_Periods>;
  /** update multiples rows of table: "training_periods" */
  update_training_periods_many?: Maybe<Array<Maybe<Training_Periods_Mutation_Response>>>;
  /** update data of the table: "training_readiness" */
  update_training_readiness?: Maybe<Training_Readiness_Mutation_Response>;
  /** update single row of the table: "training_readiness" */
  update_training_readiness_by_pk?: Maybe<Training_Readiness>;
  /** update multiples rows of table: "training_readiness" */
  update_training_readiness_many?: Maybe<Array<Maybe<Training_Readiness_Mutation_Response>>>;
  /** update data of the table: "training_weeks" */
  update_training_weeks?: Maybe<Training_Weeks_Mutation_Response>;
  /** update single row of the table: "training_weeks" */
  update_training_weeks_by_pk?: Maybe<Training_Weeks>;
  /** update multiples rows of table: "training_weeks" */
  update_training_weeks_many?: Maybe<Array<Maybe<Training_Weeks_Mutation_Response>>>;
  /** update multiples rows of table: "auth.users" */
  update_users_many?: Maybe<Array<Maybe<Users_Mutation_Response>>>;
  /** update multiples rows of table: "storage.virus" */
  update_virus_many?: Maybe<Array<Maybe<Virus_Mutation_Response>>>;
  /** update data of the table: "week_notes" */
  update_week_notes?: Maybe<Week_Notes_Mutation_Response>;
  /** update single row of the table: "week_notes" */
  update_week_notes_by_pk?: Maybe<Week_Notes>;
  /** update multiples rows of table: "week_notes" */
  update_week_notes_many?: Maybe<Array<Maybe<Week_Notes_Mutation_Response>>>;
  /** update data of the table: "week_objectives" */
  update_week_objectives?: Maybe<Week_Objectives_Mutation_Response>;
  /** update single row of the table: "week_objectives" */
  update_week_objectives_by_pk?: Maybe<Week_Objectives>;
  /** update multiples rows of table: "week_objectives" */
  update_week_objectives_many?: Maybe<Array<Maybe<Week_Objectives_Mutation_Response>>>;
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2AuthRequestArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2AuthRequestsArgs = {
  where: AuthOauth2AuthRequests_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2AuthorizationCodeArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2AuthorizationCodesArgs = {
  where: AuthOauth2AuthorizationCodes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2ClientArgs = {
  clientId: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2ClientsArgs = {
  where: AuthOauth2Clients_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2RefreshTokenArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthOauth2RefreshTokensArgs = {
  where: AuthOauth2RefreshTokens_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthProviderArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthProviderRequestArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthProviderRequestsArgs = {
  where: AuthProviderRequests_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthProvidersArgs = {
  where: AuthProviders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthRefreshTokenArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthRefreshTokenTypeArgs = {
  value: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthRefreshTokenTypesArgs = {
  where: AuthRefreshTokenTypes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthRefreshTokensArgs = {
  where: AuthRefreshTokens_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthRoleArgs = {
  role: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthRolesArgs = {
  where: AuthRoles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthUserProviderArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthUserProvidersArgs = {
  where: AuthUserProviders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthUserRoleArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthUserRolesArgs = {
  where: AuthUserRoles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteAuthUserSecurityKeyArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteAuthUserSecurityKeysArgs = {
  where: AuthUserSecurityKeys_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteBucketArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDeleteBucketsArgs = {
  where: Buckets_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteFileArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteFilesArgs = {
  where: Files_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteUserArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteUsersArgs = {
  where: Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDeleteVirusArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDeleteVirusesArgs = {
  where: Virus_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_ActivitiesArgs = {
  where: Activities_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Activities_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Activity_SamplesArgs = {
  where: Activity_Samples_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Activity_Samples_By_PkArgs = {
  activity_id: Scalars['bigint']['input'];
  recorded_at: Scalars['timestamptz']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Activity_StreamsArgs = {
  where: Activity_Streams_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Activity_Streams_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Auth_Pkce_Authorization_CodesArgs = {
  where: Auth_Pkce_Authorization_Codes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Auth_Pkce_Authorization_Codes_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Daily_HrvArgs = {
  where: Daily_Hrv_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Daily_Hrv_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Day_PlansArgs = {
  where: Day_Plans_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Day_Plans_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_ExercisesArgs = {
  where: Exercises_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Exercises_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Journal_EntriesArgs = {
  where: Journal_Entries_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Journal_Entries_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Journal_KindsArgs = {
  where: Journal_Kinds_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Journal_Kinds_By_PkArgs = {
  value: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_RacesArgs = {
  where: Races_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Races_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_SeasonsArgs = {
  where: Seasons_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Seasons_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Segment_EffortsArgs = {
  where: Segment_Efforts_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Segment_Efforts_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_SegmentsArgs = {
  where: Segments_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Segments_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_ShoesArgs = {
  where: Shoes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Shoes_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_SleepArgs = {
  where: Sleep_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Sleep_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_SportsArgs = {
  where: Sports_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Sports_By_PkArgs = {
  value: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Training_BlocksArgs = {
  where: Training_Blocks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Training_Blocks_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Training_PeriodsArgs = {
  where: Training_Periods_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Training_Periods_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Training_ReadinessArgs = {
  where: Training_Readiness_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Training_Readiness_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Training_WeeksArgs = {
  where: Training_Weeks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Training_Weeks_By_PkArgs = {
  start_week: Scalars['date']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Week_NotesArgs = {
  where: Week_Notes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Week_Notes_By_PkArgs = {
  week: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Week_ObjectivesArgs = {
  where: Week_Objectives_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Week_Objectives_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2AuthRequestArgs = {
  object: AuthOauth2AuthRequests_Insert_Input;
  on_conflict?: InputMaybe<AuthOauth2AuthRequests_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2AuthRequestsArgs = {
  objects: Array<AuthOauth2AuthRequests_Insert_Input>;
  on_conflict?: InputMaybe<AuthOauth2AuthRequests_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2AuthorizationCodeArgs = {
  object: AuthOauth2AuthorizationCodes_Insert_Input;
  on_conflict?: InputMaybe<AuthOauth2AuthorizationCodes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2AuthorizationCodesArgs = {
  objects: Array<AuthOauth2AuthorizationCodes_Insert_Input>;
  on_conflict?: InputMaybe<AuthOauth2AuthorizationCodes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2ClientArgs = {
  object: AuthOauth2Clients_Insert_Input;
  on_conflict?: InputMaybe<AuthOauth2Clients_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2ClientsArgs = {
  objects: Array<AuthOauth2Clients_Insert_Input>;
  on_conflict?: InputMaybe<AuthOauth2Clients_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2RefreshTokenArgs = {
  object: AuthOauth2RefreshTokens_Insert_Input;
  on_conflict?: InputMaybe<AuthOauth2RefreshTokens_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthOauth2RefreshTokensArgs = {
  objects: Array<AuthOauth2RefreshTokens_Insert_Input>;
  on_conflict?: InputMaybe<AuthOauth2RefreshTokens_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthProviderArgs = {
  object: AuthProviders_Insert_Input;
  on_conflict?: InputMaybe<AuthProviders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthProviderRequestArgs = {
  object: AuthProviderRequests_Insert_Input;
  on_conflict?: InputMaybe<AuthProviderRequests_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthProviderRequestsArgs = {
  objects: Array<AuthProviderRequests_Insert_Input>;
  on_conflict?: InputMaybe<AuthProviderRequests_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthProvidersArgs = {
  objects: Array<AuthProviders_Insert_Input>;
  on_conflict?: InputMaybe<AuthProviders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthRefreshTokenArgs = {
  object: AuthRefreshTokens_Insert_Input;
  on_conflict?: InputMaybe<AuthRefreshTokens_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthRefreshTokenTypeArgs = {
  object: AuthRefreshTokenTypes_Insert_Input;
  on_conflict?: InputMaybe<AuthRefreshTokenTypes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthRefreshTokenTypesArgs = {
  objects: Array<AuthRefreshTokenTypes_Insert_Input>;
  on_conflict?: InputMaybe<AuthRefreshTokenTypes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthRefreshTokensArgs = {
  objects: Array<AuthRefreshTokens_Insert_Input>;
  on_conflict?: InputMaybe<AuthRefreshTokens_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthRoleArgs = {
  object: AuthRoles_Insert_Input;
  on_conflict?: InputMaybe<AuthRoles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthRolesArgs = {
  objects: Array<AuthRoles_Insert_Input>;
  on_conflict?: InputMaybe<AuthRoles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthUserProviderArgs = {
  object: AuthUserProviders_Insert_Input;
  on_conflict?: InputMaybe<AuthUserProviders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthUserProvidersArgs = {
  objects: Array<AuthUserProviders_Insert_Input>;
  on_conflict?: InputMaybe<AuthUserProviders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthUserRoleArgs = {
  object: AuthUserRoles_Insert_Input;
  on_conflict?: InputMaybe<AuthUserRoles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthUserRolesArgs = {
  objects: Array<AuthUserRoles_Insert_Input>;
  on_conflict?: InputMaybe<AuthUserRoles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthUserSecurityKeyArgs = {
  object: AuthUserSecurityKeys_Insert_Input;
  on_conflict?: InputMaybe<AuthUserSecurityKeys_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertAuthUserSecurityKeysArgs = {
  objects: Array<AuthUserSecurityKeys_Insert_Input>;
  on_conflict?: InputMaybe<AuthUserSecurityKeys_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertBucketArgs = {
  object: Buckets_Insert_Input;
  on_conflict?: InputMaybe<Buckets_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertBucketsArgs = {
  objects: Array<Buckets_Insert_Input>;
  on_conflict?: InputMaybe<Buckets_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertFileArgs = {
  object: Files_Insert_Input;
  on_conflict?: InputMaybe<Files_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertFilesArgs = {
  objects: Array<Files_Insert_Input>;
  on_conflict?: InputMaybe<Files_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertUserArgs = {
  object: Users_Insert_Input;
  on_conflict?: InputMaybe<Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertUsersArgs = {
  objects: Array<Users_Insert_Input>;
  on_conflict?: InputMaybe<Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertVirusArgs = {
  object: Virus_Insert_Input;
  on_conflict?: InputMaybe<Virus_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsertVirusesArgs = {
  objects: Array<Virus_Insert_Input>;
  on_conflict?: InputMaybe<Virus_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_ActivitiesArgs = {
  objects: Array<Activities_Insert_Input>;
  on_conflict?: InputMaybe<Activities_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Activities_OneArgs = {
  object: Activities_Insert_Input;
  on_conflict?: InputMaybe<Activities_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Activity_SamplesArgs = {
  objects: Array<Activity_Samples_Insert_Input>;
  on_conflict?: InputMaybe<Activity_Samples_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Activity_Samples_OneArgs = {
  object: Activity_Samples_Insert_Input;
  on_conflict?: InputMaybe<Activity_Samples_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Activity_StreamsArgs = {
  objects: Array<Activity_Streams_Insert_Input>;
  on_conflict?: InputMaybe<Activity_Streams_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Activity_Streams_OneArgs = {
  object: Activity_Streams_Insert_Input;
  on_conflict?: InputMaybe<Activity_Streams_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Auth_Pkce_Authorization_CodesArgs = {
  objects: Array<Auth_Pkce_Authorization_Codes_Insert_Input>;
  on_conflict?: InputMaybe<Auth_Pkce_Authorization_Codes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Auth_Pkce_Authorization_Codes_OneArgs = {
  object: Auth_Pkce_Authorization_Codes_Insert_Input;
  on_conflict?: InputMaybe<Auth_Pkce_Authorization_Codes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Daily_HrvArgs = {
  objects: Array<Daily_Hrv_Insert_Input>;
  on_conflict?: InputMaybe<Daily_Hrv_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Daily_Hrv_OneArgs = {
  object: Daily_Hrv_Insert_Input;
  on_conflict?: InputMaybe<Daily_Hrv_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Day_PlansArgs = {
  objects: Array<Day_Plans_Insert_Input>;
  on_conflict?: InputMaybe<Day_Plans_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Day_Plans_OneArgs = {
  object: Day_Plans_Insert_Input;
  on_conflict?: InputMaybe<Day_Plans_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_ExercisesArgs = {
  objects: Array<Exercises_Insert_Input>;
  on_conflict?: InputMaybe<Exercises_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Exercises_OneArgs = {
  object: Exercises_Insert_Input;
  on_conflict?: InputMaybe<Exercises_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Journal_EntriesArgs = {
  objects: Array<Journal_Entries_Insert_Input>;
  on_conflict?: InputMaybe<Journal_Entries_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Journal_Entries_OneArgs = {
  object: Journal_Entries_Insert_Input;
  on_conflict?: InputMaybe<Journal_Entries_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Journal_KindsArgs = {
  objects: Array<Journal_Kinds_Insert_Input>;
  on_conflict?: InputMaybe<Journal_Kinds_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Journal_Kinds_OneArgs = {
  object: Journal_Kinds_Insert_Input;
  on_conflict?: InputMaybe<Journal_Kinds_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_RacesArgs = {
  objects: Array<Races_Insert_Input>;
  on_conflict?: InputMaybe<Races_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Races_OneArgs = {
  object: Races_Insert_Input;
  on_conflict?: InputMaybe<Races_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_SeasonsArgs = {
  objects: Array<Seasons_Insert_Input>;
  on_conflict?: InputMaybe<Seasons_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Seasons_OneArgs = {
  object: Seasons_Insert_Input;
  on_conflict?: InputMaybe<Seasons_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Segment_EffortsArgs = {
  objects: Array<Segment_Efforts_Insert_Input>;
  on_conflict?: InputMaybe<Segment_Efforts_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Segment_Efforts_OneArgs = {
  object: Segment_Efforts_Insert_Input;
  on_conflict?: InputMaybe<Segment_Efforts_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_SegmentsArgs = {
  objects: Array<Segments_Insert_Input>;
  on_conflict?: InputMaybe<Segments_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Segments_OneArgs = {
  object: Segments_Insert_Input;
  on_conflict?: InputMaybe<Segments_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_ShoesArgs = {
  objects: Array<Shoes_Insert_Input>;
  on_conflict?: InputMaybe<Shoes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Shoes_OneArgs = {
  object: Shoes_Insert_Input;
  on_conflict?: InputMaybe<Shoes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_SleepArgs = {
  objects: Array<Sleep_Insert_Input>;
  on_conflict?: InputMaybe<Sleep_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Sleep_OneArgs = {
  object: Sleep_Insert_Input;
  on_conflict?: InputMaybe<Sleep_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_SportsArgs = {
  objects: Array<Sports_Insert_Input>;
  on_conflict?: InputMaybe<Sports_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Sports_OneArgs = {
  object: Sports_Insert_Input;
  on_conflict?: InputMaybe<Sports_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_BlocksArgs = {
  objects: Array<Training_Blocks_Insert_Input>;
  on_conflict?: InputMaybe<Training_Blocks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_Blocks_OneArgs = {
  object: Training_Blocks_Insert_Input;
  on_conflict?: InputMaybe<Training_Blocks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_PeriodsArgs = {
  objects: Array<Training_Periods_Insert_Input>;
  on_conflict?: InputMaybe<Training_Periods_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_Periods_OneArgs = {
  object: Training_Periods_Insert_Input;
  on_conflict?: InputMaybe<Training_Periods_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_ReadinessArgs = {
  objects: Array<Training_Readiness_Insert_Input>;
  on_conflict?: InputMaybe<Training_Readiness_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_Readiness_OneArgs = {
  object: Training_Readiness_Insert_Input;
  on_conflict?: InputMaybe<Training_Readiness_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_WeeksArgs = {
  objects: Array<Training_Weeks_Insert_Input>;
  on_conflict?: InputMaybe<Training_Weeks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Training_Weeks_OneArgs = {
  object: Training_Weeks_Insert_Input;
  on_conflict?: InputMaybe<Training_Weeks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Week_NotesArgs = {
  objects: Array<Week_Notes_Insert_Input>;
  on_conflict?: InputMaybe<Week_Notes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Week_Notes_OneArgs = {
  object: Week_Notes_Insert_Input;
  on_conflict?: InputMaybe<Week_Notes_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Week_ObjectivesArgs = {
  objects: Array<Week_Objectives_Insert_Input>;
  on_conflict?: InputMaybe<Week_Objectives_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Week_Objectives_OneArgs = {
  object: Week_Objectives_Insert_Input;
  on_conflict?: InputMaybe<Week_Objectives_On_Conflict>;
};


/** mutation root */
export type Mutation_RootSave_SegmentArgs = {
  args: Save_Segment_Args;
  distinct_on?: InputMaybe<Array<Segments_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segments_Order_By>>;
  where?: InputMaybe<Segments_Bool_Exp>;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2AuthRequestArgs = {
  _set?: InputMaybe<AuthOauth2AuthRequests_Set_Input>;
  pk_columns: AuthOauth2AuthRequests_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2AuthRequestsArgs = {
  _set?: InputMaybe<AuthOauth2AuthRequests_Set_Input>;
  where: AuthOauth2AuthRequests_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2AuthorizationCodeArgs = {
  _set?: InputMaybe<AuthOauth2AuthorizationCodes_Set_Input>;
  pk_columns: AuthOauth2AuthorizationCodes_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2AuthorizationCodesArgs = {
  _set?: InputMaybe<AuthOauth2AuthorizationCodes_Set_Input>;
  where: AuthOauth2AuthorizationCodes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2ClientArgs = {
  _append?: InputMaybe<AuthOauth2Clients_Append_Input>;
  _delete_at_path?: InputMaybe<AuthOauth2Clients_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<AuthOauth2Clients_Delete_Elem_Input>;
  _delete_key?: InputMaybe<AuthOauth2Clients_Delete_Key_Input>;
  _prepend?: InputMaybe<AuthOauth2Clients_Prepend_Input>;
  _set?: InputMaybe<AuthOauth2Clients_Set_Input>;
  pk_columns: AuthOauth2Clients_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2ClientsArgs = {
  _append?: InputMaybe<AuthOauth2Clients_Append_Input>;
  _delete_at_path?: InputMaybe<AuthOauth2Clients_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<AuthOauth2Clients_Delete_Elem_Input>;
  _delete_key?: InputMaybe<AuthOauth2Clients_Delete_Key_Input>;
  _prepend?: InputMaybe<AuthOauth2Clients_Prepend_Input>;
  _set?: InputMaybe<AuthOauth2Clients_Set_Input>;
  where: AuthOauth2Clients_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2RefreshTokenArgs = {
  _set?: InputMaybe<AuthOauth2RefreshTokens_Set_Input>;
  pk_columns: AuthOauth2RefreshTokens_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthOauth2RefreshTokensArgs = {
  _set?: InputMaybe<AuthOauth2RefreshTokens_Set_Input>;
  where: AuthOauth2RefreshTokens_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthProviderArgs = {
  _set?: InputMaybe<AuthProviders_Set_Input>;
  pk_columns: AuthProviders_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthProviderRequestArgs = {
  _append?: InputMaybe<AuthProviderRequests_Append_Input>;
  _delete_at_path?: InputMaybe<AuthProviderRequests_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<AuthProviderRequests_Delete_Elem_Input>;
  _delete_key?: InputMaybe<AuthProviderRequests_Delete_Key_Input>;
  _prepend?: InputMaybe<AuthProviderRequests_Prepend_Input>;
  _set?: InputMaybe<AuthProviderRequests_Set_Input>;
  pk_columns: AuthProviderRequests_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthProviderRequestsArgs = {
  _append?: InputMaybe<AuthProviderRequests_Append_Input>;
  _delete_at_path?: InputMaybe<AuthProviderRequests_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<AuthProviderRequests_Delete_Elem_Input>;
  _delete_key?: InputMaybe<AuthProviderRequests_Delete_Key_Input>;
  _prepend?: InputMaybe<AuthProviderRequests_Prepend_Input>;
  _set?: InputMaybe<AuthProviderRequests_Set_Input>;
  where: AuthProviderRequests_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthProvidersArgs = {
  _set?: InputMaybe<AuthProviders_Set_Input>;
  where: AuthProviders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthRefreshTokenArgs = {
  _append?: InputMaybe<AuthRefreshTokens_Append_Input>;
  _delete_at_path?: InputMaybe<AuthRefreshTokens_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<AuthRefreshTokens_Delete_Elem_Input>;
  _delete_key?: InputMaybe<AuthRefreshTokens_Delete_Key_Input>;
  _prepend?: InputMaybe<AuthRefreshTokens_Prepend_Input>;
  _set?: InputMaybe<AuthRefreshTokens_Set_Input>;
  pk_columns: AuthRefreshTokens_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthRefreshTokenTypeArgs = {
  _set?: InputMaybe<AuthRefreshTokenTypes_Set_Input>;
  pk_columns: AuthRefreshTokenTypes_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthRefreshTokenTypesArgs = {
  _set?: InputMaybe<AuthRefreshTokenTypes_Set_Input>;
  where: AuthRefreshTokenTypes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthRefreshTokensArgs = {
  _append?: InputMaybe<AuthRefreshTokens_Append_Input>;
  _delete_at_path?: InputMaybe<AuthRefreshTokens_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<AuthRefreshTokens_Delete_Elem_Input>;
  _delete_key?: InputMaybe<AuthRefreshTokens_Delete_Key_Input>;
  _prepend?: InputMaybe<AuthRefreshTokens_Prepend_Input>;
  _set?: InputMaybe<AuthRefreshTokens_Set_Input>;
  where: AuthRefreshTokens_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthRoleArgs = {
  _set?: InputMaybe<AuthRoles_Set_Input>;
  pk_columns: AuthRoles_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthRolesArgs = {
  _set?: InputMaybe<AuthRoles_Set_Input>;
  where: AuthRoles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthUserProviderArgs = {
  _set?: InputMaybe<AuthUserProviders_Set_Input>;
  pk_columns: AuthUserProviders_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthUserProvidersArgs = {
  _set?: InputMaybe<AuthUserProviders_Set_Input>;
  where: AuthUserProviders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthUserRoleArgs = {
  _set?: InputMaybe<AuthUserRoles_Set_Input>;
  pk_columns: AuthUserRoles_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthUserRolesArgs = {
  _set?: InputMaybe<AuthUserRoles_Set_Input>;
  where: AuthUserRoles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateAuthUserSecurityKeyArgs = {
  _inc?: InputMaybe<AuthUserSecurityKeys_Inc_Input>;
  _set?: InputMaybe<AuthUserSecurityKeys_Set_Input>;
  pk_columns: AuthUserSecurityKeys_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateAuthUserSecurityKeysArgs = {
  _inc?: InputMaybe<AuthUserSecurityKeys_Inc_Input>;
  _set?: InputMaybe<AuthUserSecurityKeys_Set_Input>;
  where: AuthUserSecurityKeys_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateBucketArgs = {
  _inc?: InputMaybe<Buckets_Inc_Input>;
  _set?: InputMaybe<Buckets_Set_Input>;
  pk_columns: Buckets_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateBucketsArgs = {
  _inc?: InputMaybe<Buckets_Inc_Input>;
  _set?: InputMaybe<Buckets_Set_Input>;
  where: Buckets_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateFileArgs = {
  _append?: InputMaybe<Files_Append_Input>;
  _delete_at_path?: InputMaybe<Files_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Files_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Files_Delete_Key_Input>;
  _inc?: InputMaybe<Files_Inc_Input>;
  _prepend?: InputMaybe<Files_Prepend_Input>;
  _set?: InputMaybe<Files_Set_Input>;
  pk_columns: Files_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateFilesArgs = {
  _append?: InputMaybe<Files_Append_Input>;
  _delete_at_path?: InputMaybe<Files_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Files_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Files_Delete_Key_Input>;
  _inc?: InputMaybe<Files_Inc_Input>;
  _prepend?: InputMaybe<Files_Prepend_Input>;
  _set?: InputMaybe<Files_Set_Input>;
  where: Files_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateUserArgs = {
  _append?: InputMaybe<Users_Append_Input>;
  _delete_at_path?: InputMaybe<Users_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Users_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Users_Delete_Key_Input>;
  _inc?: InputMaybe<Users_Inc_Input>;
  _prepend?: InputMaybe<Users_Prepend_Input>;
  _set?: InputMaybe<Users_Set_Input>;
  pk_columns: Users_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateUsersArgs = {
  _append?: InputMaybe<Users_Append_Input>;
  _delete_at_path?: InputMaybe<Users_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Users_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Users_Delete_Key_Input>;
  _inc?: InputMaybe<Users_Inc_Input>;
  _prepend?: InputMaybe<Users_Prepend_Input>;
  _set?: InputMaybe<Users_Set_Input>;
  where: Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdateVirusArgs = {
  _append?: InputMaybe<Virus_Append_Input>;
  _delete_at_path?: InputMaybe<Virus_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Virus_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Virus_Delete_Key_Input>;
  _prepend?: InputMaybe<Virus_Prepend_Input>;
  _set?: InputMaybe<Virus_Set_Input>;
  pk_columns: Virus_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdateVirusesArgs = {
  _append?: InputMaybe<Virus_Append_Input>;
  _delete_at_path?: InputMaybe<Virus_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Virus_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Virus_Delete_Key_Input>;
  _prepend?: InputMaybe<Virus_Prepend_Input>;
  _set?: InputMaybe<Virus_Set_Input>;
  where: Virus_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_ActivitiesArgs = {
  _append?: InputMaybe<Activities_Append_Input>;
  _delete_at_path?: InputMaybe<Activities_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Activities_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Activities_Delete_Key_Input>;
  _inc?: InputMaybe<Activities_Inc_Input>;
  _prepend?: InputMaybe<Activities_Prepend_Input>;
  _set?: InputMaybe<Activities_Set_Input>;
  where: Activities_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Activities_By_PkArgs = {
  _append?: InputMaybe<Activities_Append_Input>;
  _delete_at_path?: InputMaybe<Activities_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Activities_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Activities_Delete_Key_Input>;
  _inc?: InputMaybe<Activities_Inc_Input>;
  _prepend?: InputMaybe<Activities_Prepend_Input>;
  _set?: InputMaybe<Activities_Set_Input>;
  pk_columns: Activities_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Activities_ManyArgs = {
  updates: Array<Activities_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Activity_SamplesArgs = {
  _inc?: InputMaybe<Activity_Samples_Inc_Input>;
  _set?: InputMaybe<Activity_Samples_Set_Input>;
  where: Activity_Samples_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Activity_Samples_By_PkArgs = {
  _inc?: InputMaybe<Activity_Samples_Inc_Input>;
  _set?: InputMaybe<Activity_Samples_Set_Input>;
  pk_columns: Activity_Samples_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Activity_Samples_ManyArgs = {
  updates: Array<Activity_Samples_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Activity_StreamsArgs = {
  _append?: InputMaybe<Activity_Streams_Append_Input>;
  _delete_at_path?: InputMaybe<Activity_Streams_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Activity_Streams_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Activity_Streams_Delete_Key_Input>;
  _inc?: InputMaybe<Activity_Streams_Inc_Input>;
  _prepend?: InputMaybe<Activity_Streams_Prepend_Input>;
  _set?: InputMaybe<Activity_Streams_Set_Input>;
  where: Activity_Streams_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Activity_Streams_By_PkArgs = {
  _append?: InputMaybe<Activity_Streams_Append_Input>;
  _delete_at_path?: InputMaybe<Activity_Streams_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Activity_Streams_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Activity_Streams_Delete_Key_Input>;
  _inc?: InputMaybe<Activity_Streams_Inc_Input>;
  _prepend?: InputMaybe<Activity_Streams_Prepend_Input>;
  _set?: InputMaybe<Activity_Streams_Set_Input>;
  pk_columns: Activity_Streams_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Activity_Streams_ManyArgs = {
  updates: Array<Activity_Streams_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthOauth2AuthRequests_ManyArgs = {
  updates: Array<AuthOauth2AuthRequests_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthOauth2AuthorizationCodes_ManyArgs = {
  updates: Array<AuthOauth2AuthorizationCodes_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthOauth2Clients_ManyArgs = {
  updates: Array<AuthOauth2Clients_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthOauth2RefreshTokens_ManyArgs = {
  updates: Array<AuthOauth2RefreshTokens_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthProviderRequests_ManyArgs = {
  updates: Array<AuthProviderRequests_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthProviders_ManyArgs = {
  updates: Array<AuthProviders_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthRefreshTokenTypes_ManyArgs = {
  updates: Array<AuthRefreshTokenTypes_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthRefreshTokens_ManyArgs = {
  updates: Array<AuthRefreshTokens_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthRoles_ManyArgs = {
  updates: Array<AuthRoles_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthUserProviders_ManyArgs = {
  updates: Array<AuthUserProviders_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthUserRoles_ManyArgs = {
  updates: Array<AuthUserRoles_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AuthUserSecurityKeys_ManyArgs = {
  updates: Array<AuthUserSecurityKeys_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Auth_Pkce_Authorization_CodesArgs = {
  _set?: InputMaybe<Auth_Pkce_Authorization_Codes_Set_Input>;
  where: Auth_Pkce_Authorization_Codes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Auth_Pkce_Authorization_Codes_By_PkArgs = {
  _set?: InputMaybe<Auth_Pkce_Authorization_Codes_Set_Input>;
  pk_columns: Auth_Pkce_Authorization_Codes_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Auth_Pkce_Authorization_Codes_ManyArgs = {
  updates: Array<Auth_Pkce_Authorization_Codes_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Buckets_ManyArgs = {
  updates: Array<Buckets_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Daily_HrvArgs = {
  _append?: InputMaybe<Daily_Hrv_Append_Input>;
  _delete_at_path?: InputMaybe<Daily_Hrv_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Daily_Hrv_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Daily_Hrv_Delete_Key_Input>;
  _inc?: InputMaybe<Daily_Hrv_Inc_Input>;
  _prepend?: InputMaybe<Daily_Hrv_Prepend_Input>;
  _set?: InputMaybe<Daily_Hrv_Set_Input>;
  where: Daily_Hrv_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Daily_Hrv_By_PkArgs = {
  _append?: InputMaybe<Daily_Hrv_Append_Input>;
  _delete_at_path?: InputMaybe<Daily_Hrv_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Daily_Hrv_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Daily_Hrv_Delete_Key_Input>;
  _inc?: InputMaybe<Daily_Hrv_Inc_Input>;
  _prepend?: InputMaybe<Daily_Hrv_Prepend_Input>;
  _set?: InputMaybe<Daily_Hrv_Set_Input>;
  pk_columns: Daily_Hrv_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Daily_Hrv_ManyArgs = {
  updates: Array<Daily_Hrv_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Day_PlansArgs = {
  _set?: InputMaybe<Day_Plans_Set_Input>;
  where: Day_Plans_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Day_Plans_By_PkArgs = {
  _set?: InputMaybe<Day_Plans_Set_Input>;
  pk_columns: Day_Plans_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Day_Plans_ManyArgs = {
  updates: Array<Day_Plans_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_ExercisesArgs = {
  _set?: InputMaybe<Exercises_Set_Input>;
  where: Exercises_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Exercises_By_PkArgs = {
  _set?: InputMaybe<Exercises_Set_Input>;
  pk_columns: Exercises_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Exercises_ManyArgs = {
  updates: Array<Exercises_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Files_ManyArgs = {
  updates: Array<Files_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Journal_EntriesArgs = {
  _append?: InputMaybe<Journal_Entries_Append_Input>;
  _delete_at_path?: InputMaybe<Journal_Entries_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Journal_Entries_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Journal_Entries_Delete_Key_Input>;
  _inc?: InputMaybe<Journal_Entries_Inc_Input>;
  _prepend?: InputMaybe<Journal_Entries_Prepend_Input>;
  _set?: InputMaybe<Journal_Entries_Set_Input>;
  where: Journal_Entries_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Journal_Entries_By_PkArgs = {
  _append?: InputMaybe<Journal_Entries_Append_Input>;
  _delete_at_path?: InputMaybe<Journal_Entries_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Journal_Entries_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Journal_Entries_Delete_Key_Input>;
  _inc?: InputMaybe<Journal_Entries_Inc_Input>;
  _prepend?: InputMaybe<Journal_Entries_Prepend_Input>;
  _set?: InputMaybe<Journal_Entries_Set_Input>;
  pk_columns: Journal_Entries_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Journal_Entries_ManyArgs = {
  updates: Array<Journal_Entries_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Journal_KindsArgs = {
  _inc?: InputMaybe<Journal_Kinds_Inc_Input>;
  _set?: InputMaybe<Journal_Kinds_Set_Input>;
  where: Journal_Kinds_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Journal_Kinds_By_PkArgs = {
  _inc?: InputMaybe<Journal_Kinds_Inc_Input>;
  _set?: InputMaybe<Journal_Kinds_Set_Input>;
  pk_columns: Journal_Kinds_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Journal_Kinds_ManyArgs = {
  updates: Array<Journal_Kinds_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_RacesArgs = {
  _inc?: InputMaybe<Races_Inc_Input>;
  _set?: InputMaybe<Races_Set_Input>;
  where: Races_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Races_By_PkArgs = {
  _inc?: InputMaybe<Races_Inc_Input>;
  _set?: InputMaybe<Races_Set_Input>;
  pk_columns: Races_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Races_ManyArgs = {
  updates: Array<Races_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_SeasonsArgs = {
  _set?: InputMaybe<Seasons_Set_Input>;
  where: Seasons_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Seasons_By_PkArgs = {
  _set?: InputMaybe<Seasons_Set_Input>;
  pk_columns: Seasons_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Seasons_ManyArgs = {
  updates: Array<Seasons_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Segment_EffortsArgs = {
  _inc?: InputMaybe<Segment_Efforts_Inc_Input>;
  _set?: InputMaybe<Segment_Efforts_Set_Input>;
  where: Segment_Efforts_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Segment_Efforts_By_PkArgs = {
  _inc?: InputMaybe<Segment_Efforts_Inc_Input>;
  _set?: InputMaybe<Segment_Efforts_Set_Input>;
  pk_columns: Segment_Efforts_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Segment_Efforts_ManyArgs = {
  updates: Array<Segment_Efforts_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_SegmentsArgs = {
  _inc?: InputMaybe<Segments_Inc_Input>;
  _set?: InputMaybe<Segments_Set_Input>;
  where: Segments_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Segments_By_PkArgs = {
  _inc?: InputMaybe<Segments_Inc_Input>;
  _set?: InputMaybe<Segments_Set_Input>;
  pk_columns: Segments_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Segments_ManyArgs = {
  updates: Array<Segments_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_ShoesArgs = {
  _inc?: InputMaybe<Shoes_Inc_Input>;
  _set?: InputMaybe<Shoes_Set_Input>;
  where: Shoes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Shoes_By_PkArgs = {
  _inc?: InputMaybe<Shoes_Inc_Input>;
  _set?: InputMaybe<Shoes_Set_Input>;
  pk_columns: Shoes_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Shoes_ManyArgs = {
  updates: Array<Shoes_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_SleepArgs = {
  _inc?: InputMaybe<Sleep_Inc_Input>;
  _set?: InputMaybe<Sleep_Set_Input>;
  where: Sleep_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Sleep_By_PkArgs = {
  _inc?: InputMaybe<Sleep_Inc_Input>;
  _set?: InputMaybe<Sleep_Set_Input>;
  pk_columns: Sleep_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Sleep_ManyArgs = {
  updates: Array<Sleep_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_SportsArgs = {
  _inc?: InputMaybe<Sports_Inc_Input>;
  _set?: InputMaybe<Sports_Set_Input>;
  where: Sports_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Sports_By_PkArgs = {
  _inc?: InputMaybe<Sports_Inc_Input>;
  _set?: InputMaybe<Sports_Set_Input>;
  pk_columns: Sports_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Sports_ManyArgs = {
  updates: Array<Sports_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Training_BlocksArgs = {
  _inc?: InputMaybe<Training_Blocks_Inc_Input>;
  _set?: InputMaybe<Training_Blocks_Set_Input>;
  where: Training_Blocks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Blocks_By_PkArgs = {
  _inc?: InputMaybe<Training_Blocks_Inc_Input>;
  _set?: InputMaybe<Training_Blocks_Set_Input>;
  pk_columns: Training_Blocks_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Blocks_ManyArgs = {
  updates: Array<Training_Blocks_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Training_PeriodsArgs = {
  _set?: InputMaybe<Training_Periods_Set_Input>;
  where: Training_Periods_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Periods_By_PkArgs = {
  _set?: InputMaybe<Training_Periods_Set_Input>;
  pk_columns: Training_Periods_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Periods_ManyArgs = {
  updates: Array<Training_Periods_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Training_ReadinessArgs = {
  _inc?: InputMaybe<Training_Readiness_Inc_Input>;
  _set?: InputMaybe<Training_Readiness_Set_Input>;
  where: Training_Readiness_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Readiness_By_PkArgs = {
  _inc?: InputMaybe<Training_Readiness_Inc_Input>;
  _set?: InputMaybe<Training_Readiness_Set_Input>;
  pk_columns: Training_Readiness_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Readiness_ManyArgs = {
  updates: Array<Training_Readiness_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Training_WeeksArgs = {
  _set?: InputMaybe<Training_Weeks_Set_Input>;
  where: Training_Weeks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Weeks_By_PkArgs = {
  _set?: InputMaybe<Training_Weeks_Set_Input>;
  pk_columns: Training_Weeks_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Training_Weeks_ManyArgs = {
  updates: Array<Training_Weeks_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Users_ManyArgs = {
  updates: Array<Users_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Virus_ManyArgs = {
  updates: Array<Virus_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Week_NotesArgs = {
  _set?: InputMaybe<Week_Notes_Set_Input>;
  where: Week_Notes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Week_Notes_By_PkArgs = {
  _set?: InputMaybe<Week_Notes_Set_Input>;
  pk_columns: Week_Notes_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Week_Notes_ManyArgs = {
  updates: Array<Week_Notes_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Week_ObjectivesArgs = {
  _inc?: InputMaybe<Week_Objectives_Inc_Input>;
  _set?: InputMaybe<Week_Objectives_Set_Input>;
  where: Week_Objectives_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Week_Objectives_By_PkArgs = {
  _inc?: InputMaybe<Week_Objectives_Inc_Input>;
  _set?: InputMaybe<Week_Objectives_Set_Input>;
  pk_columns: Week_Objectives_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Week_Objectives_ManyArgs = {
  updates: Array<Week_Objectives_Updates>;
};

/** Boolean expression to compare columns of type "numeric". All fields are combined with logical 'AND'. */
export type Numeric_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['numeric']['input']>;
  _gt?: InputMaybe<Scalars['numeric']['input']>;
  _gte?: InputMaybe<Scalars['numeric']['input']>;
  _in?: InputMaybe<Array<Scalars['numeric']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['numeric']['input']>;
  _lte?: InputMaybe<Scalars['numeric']['input']>;
  _neq?: InputMaybe<Scalars['numeric']['input']>;
  _nin?: InputMaybe<Array<Scalars['numeric']['input']>>;
};

/** column ordering options */
export enum Order_By {
  /** in ascending order, nulls last */
  Asc = 'asc',
  /** in ascending order, nulls first */
  AscNullsFirst = 'asc_nulls_first',
  /** in ascending order, nulls last */
  AscNullsLast = 'asc_nulls_last',
  /** in descending order, nulls first */
  Desc = 'desc',
  /** in descending order, nulls first */
  DescNullsFirst = 'desc_nulls_first',
  /** in descending order, nulls last */
  DescNullsLast = 'desc_nulls_last'
}

export type Query_Root = {
  __typename?: 'query_root';
  /** An array relationship */
  activities: Array<Activities>;
  /** An aggregate relationship */
  activities_aggregate: Activities_Aggregate;
  /** fetch data from the table: "activities" using primary key columns */
  activities_by_pk?: Maybe<Activities>;
  /** fetch data from the table: "activity_gap" */
  activity_gap: Array<Activity_Gap>;
  /** fetch aggregated fields from the table: "activity_gap" */
  activity_gap_aggregate: Activity_Gap_Aggregate;
  /** fetch data from the table: "activity_samples" */
  activity_samples: Array<Activity_Samples>;
  /** fetch aggregated fields from the table: "activity_samples" */
  activity_samples_aggregate: Activity_Samples_Aggregate;
  /** fetch data from the table: "activity_samples" using primary key columns */
  activity_samples_by_pk?: Maybe<Activity_Samples>;
  /** An array relationship */
  activity_streams: Array<Activity_Streams>;
  /** An aggregate relationship */
  activity_streams_aggregate: Activity_Streams_Aggregate;
  /** fetch data from the table: "activity_streams" using primary key columns */
  activity_streams_by_pk?: Maybe<Activity_Streams>;
  /** fetch data from the table: "auth.oauth2_auth_requests" using primary key columns */
  authOauth2AuthRequest?: Maybe<AuthOauth2AuthRequests>;
  /** fetch data from the table: "auth.oauth2_auth_requests" */
  authOauth2AuthRequests: Array<AuthOauth2AuthRequests>;
  /** fetch aggregated fields from the table: "auth.oauth2_auth_requests" */
  authOauth2AuthRequestsAggregate: AuthOauth2AuthRequests_Aggregate;
  /** fetch data from the table: "auth.oauth2_authorization_codes" using primary key columns */
  authOauth2AuthorizationCode?: Maybe<AuthOauth2AuthorizationCodes>;
  /** fetch data from the table: "auth.oauth2_authorization_codes" */
  authOauth2AuthorizationCodes: Array<AuthOauth2AuthorizationCodes>;
  /** fetch aggregated fields from the table: "auth.oauth2_authorization_codes" */
  authOauth2AuthorizationCodesAggregate: AuthOauth2AuthorizationCodes_Aggregate;
  /** fetch data from the table: "auth.oauth2_clients" using primary key columns */
  authOauth2Client?: Maybe<AuthOauth2Clients>;
  /** fetch data from the table: "auth.oauth2_clients" */
  authOauth2Clients: Array<AuthOauth2Clients>;
  /** fetch aggregated fields from the table: "auth.oauth2_clients" */
  authOauth2ClientsAggregate: AuthOauth2Clients_Aggregate;
  /** fetch data from the table: "auth.oauth2_refresh_tokens" using primary key columns */
  authOauth2RefreshToken?: Maybe<AuthOauth2RefreshTokens>;
  /** fetch data from the table: "auth.oauth2_refresh_tokens" */
  authOauth2RefreshTokens: Array<AuthOauth2RefreshTokens>;
  /** fetch aggregated fields from the table: "auth.oauth2_refresh_tokens" */
  authOauth2RefreshTokensAggregate: AuthOauth2RefreshTokens_Aggregate;
  /** fetch data from the table: "auth.providers" using primary key columns */
  authProvider?: Maybe<AuthProviders>;
  /** fetch data from the table: "auth.provider_requests" using primary key columns */
  authProviderRequest?: Maybe<AuthProviderRequests>;
  /** fetch data from the table: "auth.provider_requests" */
  authProviderRequests: Array<AuthProviderRequests>;
  /** fetch aggregated fields from the table: "auth.provider_requests" */
  authProviderRequestsAggregate: AuthProviderRequests_Aggregate;
  /** fetch data from the table: "auth.providers" */
  authProviders: Array<AuthProviders>;
  /** fetch aggregated fields from the table: "auth.providers" */
  authProvidersAggregate: AuthProviders_Aggregate;
  /** fetch data from the table: "auth.refresh_tokens" using primary key columns */
  authRefreshToken?: Maybe<AuthRefreshTokens>;
  /** fetch data from the table: "auth.refresh_token_types" using primary key columns */
  authRefreshTokenType?: Maybe<AuthRefreshTokenTypes>;
  /** fetch data from the table: "auth.refresh_token_types" */
  authRefreshTokenTypes: Array<AuthRefreshTokenTypes>;
  /** fetch aggregated fields from the table: "auth.refresh_token_types" */
  authRefreshTokenTypesAggregate: AuthRefreshTokenTypes_Aggregate;
  /** fetch data from the table: "auth.refresh_tokens" */
  authRefreshTokens: Array<AuthRefreshTokens>;
  /** fetch aggregated fields from the table: "auth.refresh_tokens" */
  authRefreshTokensAggregate: AuthRefreshTokens_Aggregate;
  /** fetch data from the table: "auth.roles" using primary key columns */
  authRole?: Maybe<AuthRoles>;
  /** fetch data from the table: "auth.roles" */
  authRoles: Array<AuthRoles>;
  /** fetch aggregated fields from the table: "auth.roles" */
  authRolesAggregate: AuthRoles_Aggregate;
  /** fetch data from the table: "auth.user_providers" using primary key columns */
  authUserProvider?: Maybe<AuthUserProviders>;
  /** fetch data from the table: "auth.user_providers" */
  authUserProviders: Array<AuthUserProviders>;
  /** fetch aggregated fields from the table: "auth.user_providers" */
  authUserProvidersAggregate: AuthUserProviders_Aggregate;
  /** fetch data from the table: "auth.user_roles" using primary key columns */
  authUserRole?: Maybe<AuthUserRoles>;
  /** fetch data from the table: "auth.user_roles" */
  authUserRoles: Array<AuthUserRoles>;
  /** fetch aggregated fields from the table: "auth.user_roles" */
  authUserRolesAggregate: AuthUserRoles_Aggregate;
  /** fetch data from the table: "auth.user_security_keys" using primary key columns */
  authUserSecurityKey?: Maybe<AuthUserSecurityKeys>;
  /** fetch data from the table: "auth.user_security_keys" */
  authUserSecurityKeys: Array<AuthUserSecurityKeys>;
  /** fetch aggregated fields from the table: "auth.user_security_keys" */
  authUserSecurityKeysAggregate: AuthUserSecurityKeys_Aggregate;
  /** fetch data from the table: "auth.pkce_authorization_codes" */
  auth_pkce_authorization_codes: Array<Auth_Pkce_Authorization_Codes>;
  /** fetch aggregated fields from the table: "auth.pkce_authorization_codes" */
  auth_pkce_authorization_codes_aggregate: Auth_Pkce_Authorization_Codes_Aggregate;
  /** fetch data from the table: "auth.pkce_authorization_codes" using primary key columns */
  auth_pkce_authorization_codes_by_pk?: Maybe<Auth_Pkce_Authorization_Codes>;
  /** fetch data from the table: "storage.buckets" using primary key columns */
  bucket?: Maybe<Buckets>;
  /** fetch data from the table: "storage.buckets" */
  buckets: Array<Buckets>;
  /** fetch aggregated fields from the table: "storage.buckets" */
  bucketsAggregate: Buckets_Aggregate;
  /** fetch data from the table: "daily_hrv" */
  daily_hrv: Array<Daily_Hrv>;
  /** fetch aggregated fields from the table: "daily_hrv" */
  daily_hrv_aggregate: Daily_Hrv_Aggregate;
  /** fetch data from the table: "daily_hrv" using primary key columns */
  daily_hrv_by_pk?: Maybe<Daily_Hrv>;
  /** An array relationship */
  day_plans: Array<Day_Plans>;
  /** An aggregate relationship */
  day_plans_aggregate: Day_Plans_Aggregate;
  /** fetch data from the table: "day_plans" using primary key columns */
  day_plans_by_pk?: Maybe<Day_Plans>;
  /** fetch data from the table: "exercises" */
  exercises: Array<Exercises>;
  /** fetch aggregated fields from the table: "exercises" */
  exercises_aggregate: Exercises_Aggregate;
  /** fetch data from the table: "exercises" using primary key columns */
  exercises_by_pk?: Maybe<Exercises>;
  /** fetch data from the table: "storage.files" using primary key columns */
  file?: Maybe<Files>;
  /** An array relationship */
  files: Array<Files>;
  /** fetch aggregated fields from the table: "storage.files" */
  filesAggregate: Files_Aggregate;
  /** fetch data from the table: "food_options" */
  food_options: Array<Food_Options>;
  /** fetch aggregated fields from the table: "food_options" */
  food_options_aggregate: Food_Options_Aggregate;
  /** fetch data from the table: "gap_curve" */
  gap_curve: Array<Gap_Curve>;
  /** fetch aggregated fields from the table: "gap_curve" */
  gap_curve_aggregate: Gap_Curve_Aggregate;
  /** fetch data from the table: "gap_trend" */
  gap_trend: Array<Gap_Trend>;
  /** fetch aggregated fields from the table: "gap_trend" */
  gap_trend_aggregate: Gap_Trend_Aggregate;
  /** fetch data from the table: "journal_entries" */
  journal_entries: Array<Journal_Entries>;
  /** fetch aggregated fields from the table: "journal_entries" */
  journal_entries_aggregate: Journal_Entries_Aggregate;
  /** fetch data from the table: "journal_entries" using primary key columns */
  journal_entries_by_pk?: Maybe<Journal_Entries>;
  /** fetch data from the table: "journal_kinds" */
  journal_kinds: Array<Journal_Kinds>;
  /** fetch aggregated fields from the table: "journal_kinds" */
  journal_kinds_aggregate: Journal_Kinds_Aggregate;
  /** fetch data from the table: "journal_kinds" using primary key columns */
  journal_kinds_by_pk?: Maybe<Journal_Kinds>;
  /** fetch data from the table: "races" */
  races: Array<Races>;
  /** fetch aggregated fields from the table: "races" */
  races_aggregate: Races_Aggregate;
  /** fetch data from the table: "races" using primary key columns */
  races_by_pk?: Maybe<Races>;
  /** fetch data from the table: "seasons" */
  seasons: Array<Seasons>;
  /** fetch aggregated fields from the table: "seasons" */
  seasons_aggregate: Seasons_Aggregate;
  /** fetch data from the table: "seasons" using primary key columns */
  seasons_by_pk?: Maybe<Seasons>;
  /** An array relationship */
  segment_efforts: Array<Segment_Efforts>;
  /** An aggregate relationship */
  segment_efforts_aggregate: Segment_Efforts_Aggregate;
  /** fetch data from the table: "segment_efforts" using primary key columns */
  segment_efforts_by_pk?: Maybe<Segment_Efforts>;
  /** fetch data from the table: "segments" */
  segments: Array<Segments>;
  /** fetch aggregated fields from the table: "segments" */
  segments_aggregate: Segments_Aggregate;
  /** fetch data from the table: "segments" using primary key columns */
  segments_by_pk?: Maybe<Segments>;
  /** An array relationship */
  shoes: Array<Shoes>;
  /** An aggregate relationship */
  shoes_aggregate: Shoes_Aggregate;
  /** fetch data from the table: "shoes" using primary key columns */
  shoes_by_pk?: Maybe<Shoes>;
  /** fetch data from the table: "sleep" */
  sleep: Array<Sleep>;
  /** fetch aggregated fields from the table: "sleep" */
  sleep_aggregate: Sleep_Aggregate;
  /** fetch data from the table: "sleep" using primary key columns */
  sleep_by_pk?: Maybe<Sleep>;
  /** fetch data from the table: "sports" */
  sports: Array<Sports>;
  /** fetch aggregated fields from the table: "sports" */
  sports_aggregate: Sports_Aggregate;
  /** fetch data from the table: "sports" using primary key columns */
  sports_by_pk?: Maybe<Sports>;
  /** An array relationship */
  training_blocks: Array<Training_Blocks>;
  /** An aggregate relationship */
  training_blocks_aggregate: Training_Blocks_Aggregate;
  /** fetch data from the table: "training_blocks" using primary key columns */
  training_blocks_by_pk?: Maybe<Training_Blocks>;
  /** fetch data from the table: "training_periods" */
  training_periods: Array<Training_Periods>;
  /** fetch aggregated fields from the table: "training_periods" */
  training_periods_aggregate: Training_Periods_Aggregate;
  /** fetch data from the table: "training_periods" using primary key columns */
  training_periods_by_pk?: Maybe<Training_Periods>;
  /** fetch data from the table: "training_readiness" */
  training_readiness: Array<Training_Readiness>;
  /** fetch aggregated fields from the table: "training_readiness" */
  training_readiness_aggregate: Training_Readiness_Aggregate;
  /** fetch data from the table: "training_readiness" using primary key columns */
  training_readiness_by_pk?: Maybe<Training_Readiness>;
  /** fetch data from the table: "training_weeks" */
  training_weeks: Array<Training_Weeks>;
  /** fetch aggregated fields from the table: "training_weeks" */
  training_weeks_aggregate: Training_Weeks_Aggregate;
  /** fetch data from the table: "training_weeks" using primary key columns */
  training_weeks_by_pk?: Maybe<Training_Weeks>;
  /** fetch data from the table: "auth.users" using primary key columns */
  user?: Maybe<Users>;
  /** fetch data from the table: "auth.users" */
  users: Array<Users>;
  /** fetch aggregated fields from the table: "auth.users" */
  usersAggregate: Users_Aggregate;
  /** fetch data from the table: "storage.virus" using primary key columns */
  virus?: Maybe<Virus>;
  /** fetch data from the table: "storage.virus" */
  viruses: Array<Virus>;
  /** fetch aggregated fields from the table: "storage.virus" */
  virusesAggregate: Virus_Aggregate;
  /** fetch data from the table: "week_notes" */
  week_notes: Array<Week_Notes>;
  /** fetch aggregated fields from the table: "week_notes" */
  week_notes_aggregate: Week_Notes_Aggregate;
  /** fetch data from the table: "week_notes" using primary key columns */
  week_notes_by_pk?: Maybe<Week_Notes>;
  /** An array relationship */
  week_objectives: Array<Week_Objectives>;
  /** An aggregate relationship */
  week_objectives_aggregate: Week_Objectives_Aggregate;
  /** fetch data from the table: "week_objectives" using primary key columns */
  week_objectives_by_pk?: Maybe<Week_Objectives>;
};


export type Query_RootActivitiesArgs = {
  distinct_on?: InputMaybe<Array<Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activities_Order_By>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};


export type Query_RootActivities_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activities_Order_By>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};


export type Query_RootActivities_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootActivity_GapArgs = {
  distinct_on?: InputMaybe<Array<Activity_Gap_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Gap_Order_By>>;
  where?: InputMaybe<Activity_Gap_Bool_Exp>;
};


export type Query_RootActivity_Gap_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Gap_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Gap_Order_By>>;
  where?: InputMaybe<Activity_Gap_Bool_Exp>;
};


export type Query_RootActivity_SamplesArgs = {
  distinct_on?: InputMaybe<Array<Activity_Samples_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Samples_Order_By>>;
  where?: InputMaybe<Activity_Samples_Bool_Exp>;
};


export type Query_RootActivity_Samples_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Samples_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Samples_Order_By>>;
  where?: InputMaybe<Activity_Samples_Bool_Exp>;
};


export type Query_RootActivity_Samples_By_PkArgs = {
  activity_id: Scalars['bigint']['input'];
  recorded_at: Scalars['timestamptz']['input'];
};


export type Query_RootActivity_StreamsArgs = {
  distinct_on?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Streams_Order_By>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


export type Query_RootActivity_Streams_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Streams_Order_By>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


export type Query_RootActivity_Streams_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootAuthOauth2AuthRequestArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthOauth2AuthRequestsArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


export type Query_RootAuthOauth2AuthRequestsAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


export type Query_RootAuthOauth2AuthorizationCodeArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthOauth2AuthorizationCodesArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


export type Query_RootAuthOauth2AuthorizationCodesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


export type Query_RootAuthOauth2ClientArgs = {
  clientId: Scalars['String']['input'];
};


export type Query_RootAuthOauth2ClientsArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2Clients_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2Clients_Order_By>>;
  where?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
};


export type Query_RootAuthOauth2ClientsAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2Clients_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2Clients_Order_By>>;
  where?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
};


export type Query_RootAuthOauth2RefreshTokenArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthOauth2RefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


export type Query_RootAuthOauth2RefreshTokensAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


export type Query_RootAuthProviderArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootAuthProviderRequestArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthProviderRequestsArgs = {
  distinct_on?: InputMaybe<Array<AuthProviderRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviderRequests_Order_By>>;
  where?: InputMaybe<AuthProviderRequests_Bool_Exp>;
};


export type Query_RootAuthProviderRequestsAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthProviderRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviderRequests_Order_By>>;
  where?: InputMaybe<AuthProviderRequests_Bool_Exp>;
};


export type Query_RootAuthProvidersArgs = {
  distinct_on?: InputMaybe<Array<AuthProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviders_Order_By>>;
  where?: InputMaybe<AuthProviders_Bool_Exp>;
};


export type Query_RootAuthProvidersAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviders_Order_By>>;
  where?: InputMaybe<AuthProviders_Bool_Exp>;
};


export type Query_RootAuthRefreshTokenArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthRefreshTokenTypeArgs = {
  value: Scalars['String']['input'];
};


export type Query_RootAuthRefreshTokenTypesArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokenTypes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokenTypes_Order_By>>;
  where?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
};


export type Query_RootAuthRefreshTokenTypesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokenTypes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokenTypes_Order_By>>;
  where?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
};


export type Query_RootAuthRefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


export type Query_RootAuthRefreshTokensAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


export type Query_RootAuthRoleArgs = {
  role: Scalars['String']['input'];
};


export type Query_RootAuthRolesArgs = {
  distinct_on?: InputMaybe<Array<AuthRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRoles_Order_By>>;
  where?: InputMaybe<AuthRoles_Bool_Exp>;
};


export type Query_RootAuthRolesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRoles_Order_By>>;
  where?: InputMaybe<AuthRoles_Bool_Exp>;
};


export type Query_RootAuthUserProviderArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthUserProvidersArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


export type Query_RootAuthUserProvidersAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


export type Query_RootAuthUserRoleArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthUserRolesArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


export type Query_RootAuthUserRolesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


export type Query_RootAuthUserSecurityKeyArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAuthUserSecurityKeysArgs = {
  distinct_on?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserSecurityKeys_Order_By>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


export type Query_RootAuthUserSecurityKeysAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserSecurityKeys_Order_By>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


export type Query_RootAuth_Pkce_Authorization_CodesArgs = {
  distinct_on?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Order_By>>;
  where?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
};


export type Query_RootAuth_Pkce_Authorization_Codes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Order_By>>;
  where?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
};


export type Query_RootAuth_Pkce_Authorization_Codes_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootBucketArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootBucketsArgs = {
  distinct_on?: InputMaybe<Array<Buckets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Buckets_Order_By>>;
  where?: InputMaybe<Buckets_Bool_Exp>;
};


export type Query_RootBucketsAggregateArgs = {
  distinct_on?: InputMaybe<Array<Buckets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Buckets_Order_By>>;
  where?: InputMaybe<Buckets_Bool_Exp>;
};


export type Query_RootDaily_HrvArgs = {
  distinct_on?: InputMaybe<Array<Daily_Hrv_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Daily_Hrv_Order_By>>;
  where?: InputMaybe<Daily_Hrv_Bool_Exp>;
};


export type Query_RootDaily_Hrv_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Daily_Hrv_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Daily_Hrv_Order_By>>;
  where?: InputMaybe<Daily_Hrv_Bool_Exp>;
};


export type Query_RootDaily_Hrv_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootDay_PlansArgs = {
  distinct_on?: InputMaybe<Array<Day_Plans_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Day_Plans_Order_By>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


export type Query_RootDay_Plans_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Day_Plans_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Day_Plans_Order_By>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


export type Query_RootDay_Plans_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootExercisesArgs = {
  distinct_on?: InputMaybe<Array<Exercises_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Exercises_Order_By>>;
  where?: InputMaybe<Exercises_Bool_Exp>;
};


export type Query_RootExercises_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Exercises_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Exercises_Order_By>>;
  where?: InputMaybe<Exercises_Bool_Exp>;
};


export type Query_RootExercises_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootFileArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootFilesArgs = {
  distinct_on?: InputMaybe<Array<Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Files_Order_By>>;
  where?: InputMaybe<Files_Bool_Exp>;
};


export type Query_RootFilesAggregateArgs = {
  distinct_on?: InputMaybe<Array<Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Files_Order_By>>;
  where?: InputMaybe<Files_Bool_Exp>;
};


export type Query_RootFood_OptionsArgs = {
  distinct_on?: InputMaybe<Array<Food_Options_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Food_Options_Order_By>>;
  where?: InputMaybe<Food_Options_Bool_Exp>;
};


export type Query_RootFood_Options_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Food_Options_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Food_Options_Order_By>>;
  where?: InputMaybe<Food_Options_Bool_Exp>;
};


export type Query_RootGap_CurveArgs = {
  distinct_on?: InputMaybe<Array<Gap_Curve_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Curve_Order_By>>;
  where?: InputMaybe<Gap_Curve_Bool_Exp>;
};


export type Query_RootGap_Curve_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Gap_Curve_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Curve_Order_By>>;
  where?: InputMaybe<Gap_Curve_Bool_Exp>;
};


export type Query_RootGap_TrendArgs = {
  distinct_on?: InputMaybe<Array<Gap_Trend_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Trend_Order_By>>;
  where?: InputMaybe<Gap_Trend_Bool_Exp>;
};


export type Query_RootGap_Trend_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Gap_Trend_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Trend_Order_By>>;
  where?: InputMaybe<Gap_Trend_Bool_Exp>;
};


export type Query_RootJournal_EntriesArgs = {
  distinct_on?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Entries_Order_By>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};


export type Query_RootJournal_Entries_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Entries_Order_By>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};


export type Query_RootJournal_Entries_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootJournal_KindsArgs = {
  distinct_on?: InputMaybe<Array<Journal_Kinds_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Kinds_Order_By>>;
  where?: InputMaybe<Journal_Kinds_Bool_Exp>;
};


export type Query_RootJournal_Kinds_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Journal_Kinds_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Kinds_Order_By>>;
  where?: InputMaybe<Journal_Kinds_Bool_Exp>;
};


export type Query_RootJournal_Kinds_By_PkArgs = {
  value: Scalars['String']['input'];
};


export type Query_RootRacesArgs = {
  distinct_on?: InputMaybe<Array<Races_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Races_Order_By>>;
  where?: InputMaybe<Races_Bool_Exp>;
};


export type Query_RootRaces_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Races_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Races_Order_By>>;
  where?: InputMaybe<Races_Bool_Exp>;
};


export type Query_RootRaces_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootSeasonsArgs = {
  distinct_on?: InputMaybe<Array<Seasons_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Seasons_Order_By>>;
  where?: InputMaybe<Seasons_Bool_Exp>;
};


export type Query_RootSeasons_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Seasons_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Seasons_Order_By>>;
  where?: InputMaybe<Seasons_Bool_Exp>;
};


export type Query_RootSeasons_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootSegment_EffortsArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


export type Query_RootSegment_Efforts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


export type Query_RootSegment_Efforts_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootSegmentsArgs = {
  distinct_on?: InputMaybe<Array<Segments_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segments_Order_By>>;
  where?: InputMaybe<Segments_Bool_Exp>;
};


export type Query_RootSegments_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Segments_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segments_Order_By>>;
  where?: InputMaybe<Segments_Bool_Exp>;
};


export type Query_RootSegments_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootShoesArgs = {
  distinct_on?: InputMaybe<Array<Shoes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shoes_Order_By>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


export type Query_RootShoes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Shoes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shoes_Order_By>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


export type Query_RootShoes_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootSleepArgs = {
  distinct_on?: InputMaybe<Array<Sleep_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sleep_Order_By>>;
  where?: InputMaybe<Sleep_Bool_Exp>;
};


export type Query_RootSleep_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Sleep_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sleep_Order_By>>;
  where?: InputMaybe<Sleep_Bool_Exp>;
};


export type Query_RootSleep_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootSportsArgs = {
  distinct_on?: InputMaybe<Array<Sports_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sports_Order_By>>;
  where?: InputMaybe<Sports_Bool_Exp>;
};


export type Query_RootSports_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Sports_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sports_Order_By>>;
  where?: InputMaybe<Sports_Bool_Exp>;
};


export type Query_RootSports_By_PkArgs = {
  value: Scalars['String']['input'];
};


export type Query_RootTraining_BlocksArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


export type Query_RootTraining_Blocks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


export type Query_RootTraining_Blocks_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootTraining_PeriodsArgs = {
  distinct_on?: InputMaybe<Array<Training_Periods_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Periods_Order_By>>;
  where?: InputMaybe<Training_Periods_Bool_Exp>;
};


export type Query_RootTraining_Periods_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Periods_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Periods_Order_By>>;
  where?: InputMaybe<Training_Periods_Bool_Exp>;
};


export type Query_RootTraining_Periods_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootTraining_ReadinessArgs = {
  distinct_on?: InputMaybe<Array<Training_Readiness_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Readiness_Order_By>>;
  where?: InputMaybe<Training_Readiness_Bool_Exp>;
};


export type Query_RootTraining_Readiness_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Readiness_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Readiness_Order_By>>;
  where?: InputMaybe<Training_Readiness_Bool_Exp>;
};


export type Query_RootTraining_Readiness_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Query_RootTraining_WeeksArgs = {
  distinct_on?: InputMaybe<Array<Training_Weeks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Weeks_Order_By>>;
  where?: InputMaybe<Training_Weeks_Bool_Exp>;
};


export type Query_RootTraining_Weeks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Weeks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Weeks_Order_By>>;
  where?: InputMaybe<Training_Weeks_Bool_Exp>;
};


export type Query_RootTraining_Weeks_By_PkArgs = {
  start_week: Scalars['date']['input'];
};


export type Query_RootUserArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootUsersArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Query_RootUsersAggregateArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Query_RootVirusArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootVirusesArgs = {
  distinct_on?: InputMaybe<Array<Virus_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Virus_Order_By>>;
  where?: InputMaybe<Virus_Bool_Exp>;
};


export type Query_RootVirusesAggregateArgs = {
  distinct_on?: InputMaybe<Array<Virus_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Virus_Order_By>>;
  where?: InputMaybe<Virus_Bool_Exp>;
};


export type Query_RootWeek_NotesArgs = {
  distinct_on?: InputMaybe<Array<Week_Notes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Notes_Order_By>>;
  where?: InputMaybe<Week_Notes_Bool_Exp>;
};


export type Query_RootWeek_Notes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Week_Notes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Notes_Order_By>>;
  where?: InputMaybe<Week_Notes_Bool_Exp>;
};


export type Query_RootWeek_Notes_By_PkArgs = {
  week: Scalars['String']['input'];
};


export type Query_RootWeek_ObjectivesArgs = {
  distinct_on?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Objectives_Order_By>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};


export type Query_RootWeek_Objectives_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Objectives_Order_By>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};


export type Query_RootWeek_Objectives_By_PkArgs = {
  id: Scalars['bigint']['input'];
};

/** columns and relationships of "races" */
export type Races = {
  __typename?: 'races';
  date: Scalars['date']['output'];
  distance_m?: Maybe<Scalars['numeric']['output']>;
  elevation_gain_m?: Maybe<Scalars['numeric']['output']>;
  id: Scalars['bigint']['output'];
  name: Scalars['String']['output'];
  priority?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "races" */
export type Races_Aggregate = {
  __typename?: 'races_aggregate';
  aggregate?: Maybe<Races_Aggregate_Fields>;
  nodes: Array<Races>;
};

/** aggregate fields of "races" */
export type Races_Aggregate_Fields = {
  __typename?: 'races_aggregate_fields';
  avg?: Maybe<Races_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Races_Max_Fields>;
  min?: Maybe<Races_Min_Fields>;
  stddev?: Maybe<Races_Stddev_Fields>;
  stddev_pop?: Maybe<Races_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Races_Stddev_Samp_Fields>;
  sum?: Maybe<Races_Sum_Fields>;
  var_pop?: Maybe<Races_Var_Pop_Fields>;
  var_samp?: Maybe<Races_Var_Samp_Fields>;
  variance?: Maybe<Races_Variance_Fields>;
};


/** aggregate fields of "races" */
export type Races_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Races_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Races_Avg_Fields = {
  __typename?: 'races_avg_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "races". All fields are combined with a logical 'AND'. */
export type Races_Bool_Exp = {
  _and?: InputMaybe<Array<Races_Bool_Exp>>;
  _not?: InputMaybe<Races_Bool_Exp>;
  _or?: InputMaybe<Array<Races_Bool_Exp>>;
  date?: InputMaybe<Date_Comparison_Exp>;
  distance_m?: InputMaybe<Numeric_Comparison_Exp>;
  elevation_gain_m?: InputMaybe<Numeric_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  priority?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "races" */
export enum Races_Constraint {
  /** unique or primary key constraint on columns "id" */
  RacesPkey = 'races_pkey'
}

/** input type for incrementing numeric columns in table "races" */
export type Races_Inc_Input = {
  distance_m?: InputMaybe<Scalars['numeric']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "races" */
export type Races_Insert_Input = {
  date?: InputMaybe<Scalars['date']['input']>;
  distance_m?: InputMaybe<Scalars['numeric']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['numeric']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  priority?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Races_Max_Fields = {
  __typename?: 'races_max_fields';
  date?: Maybe<Scalars['date']['output']>;
  distance_m?: Maybe<Scalars['numeric']['output']>;
  elevation_gain_m?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  priority?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Races_Min_Fields = {
  __typename?: 'races_min_fields';
  date?: Maybe<Scalars['date']['output']>;
  distance_m?: Maybe<Scalars['numeric']['output']>;
  elevation_gain_m?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  priority?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "races" */
export type Races_Mutation_Response = {
  __typename?: 'races_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Races>;
};

/** on_conflict condition type for table "races" */
export type Races_On_Conflict = {
  constraint: Races_Constraint;
  update_columns?: Array<Races_Update_Column>;
  where?: InputMaybe<Races_Bool_Exp>;
};

/** Ordering options when selecting data from "races". */
export type Races_Order_By = {
  date?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  priority?: InputMaybe<Order_By>;
};

/** primary key columns input for table: races */
export type Races_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "races" */
export enum Races_Select_Column {
  /** column name */
  Date = 'date',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  Priority = 'priority'
}

/** input type for updating data in table "races" */
export type Races_Set_Input = {
  date?: InputMaybe<Scalars['date']['input']>;
  distance_m?: InputMaybe<Scalars['numeric']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['numeric']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  priority?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Races_Stddev_Fields = {
  __typename?: 'races_stddev_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Races_Stddev_Pop_Fields = {
  __typename?: 'races_stddev_pop_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Races_Stddev_Samp_Fields = {
  __typename?: 'races_stddev_samp_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "races" */
export type Races_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Races_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Races_Stream_Cursor_Value_Input = {
  date?: InputMaybe<Scalars['date']['input']>;
  distance_m?: InputMaybe<Scalars['numeric']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['numeric']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  priority?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Races_Sum_Fields = {
  __typename?: 'races_sum_fields';
  distance_m?: Maybe<Scalars['numeric']['output']>;
  elevation_gain_m?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
};

/** update columns of table "races" */
export enum Races_Update_Column {
  /** column name */
  Date = 'date',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  Name = 'name',
  /** column name */
  Priority = 'priority'
}

export type Races_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Races_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Races_Set_Input>;
  /** filter the rows which have to be updated */
  where: Races_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Races_Var_Pop_Fields = {
  __typename?: 'races_var_pop_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Races_Var_Samp_Fields = {
  __typename?: 'races_var_samp_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Races_Variance_Fields = {
  __typename?: 'races_variance_fields';
  distance_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
};

export type Save_Segment_Args = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  from_elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  to_elapsed_s?: InputMaybe<Scalars['Int']['input']>;
};

/** columns and relationships of "seasons" */
export type Seasons = {
  __typename?: 'seasons';
  description?: Maybe<Scalars['String']['output']>;
  end_week: Scalars['date']['output'];
  id: Scalars['bigint']['output'];
  name: Scalars['String']['output'];
  start_week: Scalars['date']['output'];
  /** An array relationship */
  training_blocks: Array<Training_Blocks>;
  /** An aggregate relationship */
  training_blocks_aggregate: Training_Blocks_Aggregate;
};


/** columns and relationships of "seasons" */
export type SeasonsTraining_BlocksArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


/** columns and relationships of "seasons" */
export type SeasonsTraining_Blocks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};

/** aggregated selection of "seasons" */
export type Seasons_Aggregate = {
  __typename?: 'seasons_aggregate';
  aggregate?: Maybe<Seasons_Aggregate_Fields>;
  nodes: Array<Seasons>;
};

/** aggregate fields of "seasons" */
export type Seasons_Aggregate_Fields = {
  __typename?: 'seasons_aggregate_fields';
  avg?: Maybe<Seasons_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Seasons_Max_Fields>;
  min?: Maybe<Seasons_Min_Fields>;
  stddev?: Maybe<Seasons_Stddev_Fields>;
  stddev_pop?: Maybe<Seasons_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Seasons_Stddev_Samp_Fields>;
  sum?: Maybe<Seasons_Sum_Fields>;
  var_pop?: Maybe<Seasons_Var_Pop_Fields>;
  var_samp?: Maybe<Seasons_Var_Samp_Fields>;
  variance?: Maybe<Seasons_Variance_Fields>;
};


/** aggregate fields of "seasons" */
export type Seasons_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Seasons_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Seasons_Avg_Fields = {
  __typename?: 'seasons_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "seasons". All fields are combined with a logical 'AND'. */
export type Seasons_Bool_Exp = {
  _and?: InputMaybe<Array<Seasons_Bool_Exp>>;
  _not?: InputMaybe<Seasons_Bool_Exp>;
  _or?: InputMaybe<Array<Seasons_Bool_Exp>>;
  description?: InputMaybe<String_Comparison_Exp>;
  end_week?: InputMaybe<Date_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  start_week?: InputMaybe<Date_Comparison_Exp>;
  training_blocks?: InputMaybe<Training_Blocks_Bool_Exp>;
  training_blocks_aggregate?: InputMaybe<Training_Blocks_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "seasons" */
export enum Seasons_Constraint {
  /** unique or primary key constraint on columns "id" */
  SeasonsPkey = 'seasons_pkey'
}

/** input type for inserting data into table "seasons" */
export type Seasons_Insert_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  end_week?: InputMaybe<Scalars['date']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  start_week?: InputMaybe<Scalars['date']['input']>;
  training_blocks?: InputMaybe<Training_Blocks_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Seasons_Max_Fields = {
  __typename?: 'seasons_max_fields';
  description?: Maybe<Scalars['String']['output']>;
  end_week?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  start_week?: Maybe<Scalars['date']['output']>;
};

/** aggregate min on columns */
export type Seasons_Min_Fields = {
  __typename?: 'seasons_min_fields';
  description?: Maybe<Scalars['String']['output']>;
  end_week?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  start_week?: Maybe<Scalars['date']['output']>;
};

/** response of any mutation on the table "seasons" */
export type Seasons_Mutation_Response = {
  __typename?: 'seasons_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Seasons>;
};

/** input type for inserting object relation for remote table "seasons" */
export type Seasons_Obj_Rel_Insert_Input = {
  data: Seasons_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Seasons_On_Conflict>;
};

/** on_conflict condition type for table "seasons" */
export type Seasons_On_Conflict = {
  constraint: Seasons_Constraint;
  update_columns?: Array<Seasons_Update_Column>;
  where?: InputMaybe<Seasons_Bool_Exp>;
};

/** Ordering options when selecting data from "seasons". */
export type Seasons_Order_By = {
  description?: InputMaybe<Order_By>;
  end_week?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  start_week?: InputMaybe<Order_By>;
  training_blocks_aggregate?: InputMaybe<Training_Blocks_Aggregate_Order_By>;
};

/** primary key columns input for table: seasons */
export type Seasons_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "seasons" */
export enum Seasons_Select_Column {
  /** column name */
  Description = 'description',
  /** column name */
  EndWeek = 'end_week',
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  StartWeek = 'start_week'
}

/** input type for updating data in table "seasons" */
export type Seasons_Set_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  end_week?: InputMaybe<Scalars['date']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  start_week?: InputMaybe<Scalars['date']['input']>;
};

/** aggregate stddev on columns */
export type Seasons_Stddev_Fields = {
  __typename?: 'seasons_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Seasons_Stddev_Pop_Fields = {
  __typename?: 'seasons_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Seasons_Stddev_Samp_Fields = {
  __typename?: 'seasons_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "seasons" */
export type Seasons_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Seasons_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Seasons_Stream_Cursor_Value_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  end_week?: InputMaybe<Scalars['date']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  start_week?: InputMaybe<Scalars['date']['input']>;
};

/** aggregate sum on columns */
export type Seasons_Sum_Fields = {
  __typename?: 'seasons_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
};

/** update columns of table "seasons" */
export enum Seasons_Update_Column {
  /** column name */
  Description = 'description',
  /** column name */
  EndWeek = 'end_week',
  /** column name */
  Name = 'name',
  /** column name */
  StartWeek = 'start_week'
}

export type Seasons_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Seasons_Set_Input>;
  /** filter the rows which have to be updated */
  where: Seasons_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Seasons_Var_Pop_Fields = {
  __typename?: 'seasons_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Seasons_Var_Samp_Fields = {
  __typename?: 'seasons_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Seasons_Variance_Fields = {
  __typename?: 'seasons_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "segment_efforts" */
export type Segment_Efforts = {
  __typename?: 'segment_efforts';
  /** An object relationship */
  activity: Activities;
  activity_id: Scalars['bigint']['output'];
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m: Scalars['float8']['output'];
  elapsed_s: Scalars['Int']['output'];
  ended_at: Scalars['timestamptz']['output'];
  id: Scalars['bigint']['output'];
  max_hr?: Maybe<Scalars['smallint']['output']>;
  /** An object relationship */
  segment: Segments;
  segment_id: Scalars['bigint']['output'];
  started_at: Scalars['timestamptz']['output'];
};

/** aggregated selection of "segment_efforts" */
export type Segment_Efforts_Aggregate = {
  __typename?: 'segment_efforts_aggregate';
  aggregate?: Maybe<Segment_Efforts_Aggregate_Fields>;
  nodes: Array<Segment_Efforts>;
};

export type Segment_Efforts_Aggregate_Bool_Exp = {
  avg?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Avg>;
  corr?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Corr>;
  count?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Count>;
  covar_samp?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp>;
  max?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Max>;
  min?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Min>;
  stddev_samp?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Stddev_Samp>;
  sum?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Sum>;
  var_samp?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp_Var_Samp>;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Avg = {
  arguments: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Avg_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Corr = {
  arguments: Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments = {
  X: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments_Columns;
  Y: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments_Columns;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp = {
  arguments: Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments = {
  X: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
  Y: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Max = {
  arguments: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Max_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Min = {
  arguments: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Min_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Stddev_Samp = {
  arguments: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Sum = {
  arguments: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Sum_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

export type Segment_Efforts_Aggregate_Bool_Exp_Var_Samp = {
  arguments: Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Segment_Efforts_Bool_Exp>;
  predicate: Float8_Comparison_Exp;
};

/** aggregate fields of "segment_efforts" */
export type Segment_Efforts_Aggregate_Fields = {
  __typename?: 'segment_efforts_aggregate_fields';
  avg?: Maybe<Segment_Efforts_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Segment_Efforts_Max_Fields>;
  min?: Maybe<Segment_Efforts_Min_Fields>;
  stddev?: Maybe<Segment_Efforts_Stddev_Fields>;
  stddev_pop?: Maybe<Segment_Efforts_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Segment_Efforts_Stddev_Samp_Fields>;
  sum?: Maybe<Segment_Efforts_Sum_Fields>;
  var_pop?: Maybe<Segment_Efforts_Var_Pop_Fields>;
  var_samp?: Maybe<Segment_Efforts_Var_Samp_Fields>;
  variance?: Maybe<Segment_Efforts_Variance_Fields>;
};


/** aggregate fields of "segment_efforts" */
export type Segment_Efforts_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "segment_efforts" */
export type Segment_Efforts_Aggregate_Order_By = {
  avg?: InputMaybe<Segment_Efforts_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Segment_Efforts_Max_Order_By>;
  min?: InputMaybe<Segment_Efforts_Min_Order_By>;
  stddev?: InputMaybe<Segment_Efforts_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Segment_Efforts_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Segment_Efforts_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Segment_Efforts_Sum_Order_By>;
  var_pop?: InputMaybe<Segment_Efforts_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Segment_Efforts_Var_Samp_Order_By>;
  variance?: InputMaybe<Segment_Efforts_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "segment_efforts" */
export type Segment_Efforts_Arr_Rel_Insert_Input = {
  data: Array<Segment_Efforts_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Segment_Efforts_On_Conflict>;
};

/** aggregate avg on columns */
export type Segment_Efforts_Avg_Fields = {
  __typename?: 'segment_efforts_avg_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "segment_efforts" */
export type Segment_Efforts_Avg_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "segment_efforts". All fields are combined with a logical 'AND'. */
export type Segment_Efforts_Bool_Exp = {
  _and?: InputMaybe<Array<Segment_Efforts_Bool_Exp>>;
  _not?: InputMaybe<Segment_Efforts_Bool_Exp>;
  _or?: InputMaybe<Array<Segment_Efforts_Bool_Exp>>;
  activity?: InputMaybe<Activities_Bool_Exp>;
  activity_id?: InputMaybe<Bigint_Comparison_Exp>;
  ascent_m?: InputMaybe<Float_Comparison_Exp>;
  avg_hr?: InputMaybe<Float_Comparison_Exp>;
  descent_m?: InputMaybe<Float_Comparison_Exp>;
  distance_m?: InputMaybe<Float8_Comparison_Exp>;
  elapsed_s?: InputMaybe<Int_Comparison_Exp>;
  ended_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  max_hr?: InputMaybe<Smallint_Comparison_Exp>;
  segment?: InputMaybe<Segments_Bool_Exp>;
  segment_id?: InputMaybe<Bigint_Comparison_Exp>;
  started_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "segment_efforts" */
export enum Segment_Efforts_Constraint {
  /** unique or primary key constraint on columns "id" */
  SegmentEffortsPkey = 'segment_efforts_pkey',
  /** unique or primary key constraint on columns "started_at", "segment_id", "activity_id" */
  SegmentEffortsUnique = 'segment_efforts_unique'
}

/** input type for incrementing numeric columns in table "segment_efforts" */
export type Segment_Efforts_Inc_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  ascent_m?: InputMaybe<Scalars['Float']['input']>;
  avg_hr?: InputMaybe<Scalars['Float']['input']>;
  descent_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  max_hr?: InputMaybe<Scalars['smallint']['input']>;
  segment_id?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "segment_efforts" */
export type Segment_Efforts_Insert_Input = {
  activity?: InputMaybe<Activities_Obj_Rel_Insert_Input>;
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  ascent_m?: InputMaybe<Scalars['Float']['input']>;
  avg_hr?: InputMaybe<Scalars['Float']['input']>;
  descent_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  ended_at?: InputMaybe<Scalars['timestamptz']['input']>;
  max_hr?: InputMaybe<Scalars['smallint']['input']>;
  segment?: InputMaybe<Segments_Obj_Rel_Insert_Input>;
  segment_id?: InputMaybe<Scalars['bigint']['input']>;
  started_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Segment_Efforts_Max_Fields = {
  __typename?: 'segment_efforts_max_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  elapsed_s?: Maybe<Scalars['Int']['output']>;
  ended_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  max_hr?: Maybe<Scalars['smallint']['output']>;
  segment_id?: Maybe<Scalars['bigint']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "segment_efforts" */
export type Segment_Efforts_Max_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  ended_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Segment_Efforts_Min_Fields = {
  __typename?: 'segment_efforts_min_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  elapsed_s?: Maybe<Scalars['Int']['output']>;
  ended_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  max_hr?: Maybe<Scalars['smallint']['output']>;
  segment_id?: Maybe<Scalars['bigint']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "segment_efforts" */
export type Segment_Efforts_Min_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  ended_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "segment_efforts" */
export type Segment_Efforts_Mutation_Response = {
  __typename?: 'segment_efforts_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Segment_Efforts>;
};

/** on_conflict condition type for table "segment_efforts" */
export type Segment_Efforts_On_Conflict = {
  constraint: Segment_Efforts_Constraint;
  update_columns?: Array<Segment_Efforts_Update_Column>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};

/** Ordering options when selecting data from "segment_efforts". */
export type Segment_Efforts_Order_By = {
  activity?: InputMaybe<Activities_Order_By>;
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  ended_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment?: InputMaybe<Segments_Order_By>;
  segment_id?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: segment_efforts */
export type Segment_Efforts_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  AscentM = 'ascent_m',
  /** column name */
  AvgHr = 'avg_hr',
  /** column name */
  DescentM = 'descent_m',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  ElapsedS = 'elapsed_s',
  /** column name */
  EndedAt = 'ended_at',
  /** column name */
  Id = 'id',
  /** column name */
  MaxHr = 'max_hr',
  /** column name */
  SegmentId = 'segment_id',
  /** column name */
  StartedAt = 'started_at'
}

/** select "segment_efforts_aggregate_bool_exp_avg_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Avg_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_corr_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_covar_samp_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_max_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Max_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_min_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Min_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_stddev_samp_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_sum_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Sum_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** select "segment_efforts_aggregate_bool_exp_var_samp_arguments_columns" columns of table "segment_efforts" */
export enum Segment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns {
  /** column name */
  DistanceM = 'distance_m'
}

/** input type for updating data in table "segment_efforts" */
export type Segment_Efforts_Set_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  ascent_m?: InputMaybe<Scalars['Float']['input']>;
  avg_hr?: InputMaybe<Scalars['Float']['input']>;
  descent_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  ended_at?: InputMaybe<Scalars['timestamptz']['input']>;
  max_hr?: InputMaybe<Scalars['smallint']['input']>;
  segment_id?: InputMaybe<Scalars['bigint']['input']>;
  started_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Segment_Efforts_Stddev_Fields = {
  __typename?: 'segment_efforts_stddev_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "segment_efforts" */
export type Segment_Efforts_Stddev_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Segment_Efforts_Stddev_Pop_Fields = {
  __typename?: 'segment_efforts_stddev_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "segment_efforts" */
export type Segment_Efforts_Stddev_Pop_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Segment_Efforts_Stddev_Samp_Fields = {
  __typename?: 'segment_efforts_stddev_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "segment_efforts" */
export type Segment_Efforts_Stddev_Samp_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "segment_efforts" */
export type Segment_Efforts_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Segment_Efforts_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Segment_Efforts_Stream_Cursor_Value_Input = {
  activity_id?: InputMaybe<Scalars['bigint']['input']>;
  ascent_m?: InputMaybe<Scalars['Float']['input']>;
  avg_hr?: InputMaybe<Scalars['Float']['input']>;
  descent_m?: InputMaybe<Scalars['Float']['input']>;
  distance_m?: InputMaybe<Scalars['float8']['input']>;
  elapsed_s?: InputMaybe<Scalars['Int']['input']>;
  ended_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  max_hr?: InputMaybe<Scalars['smallint']['input']>;
  segment_id?: InputMaybe<Scalars['bigint']['input']>;
  started_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Segment_Efforts_Sum_Fields = {
  __typename?: 'segment_efforts_sum_fields';
  activity_id?: Maybe<Scalars['bigint']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['float8']['output']>;
  elapsed_s?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  max_hr?: Maybe<Scalars['smallint']['output']>;
  segment_id?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "segment_efforts" */
export type Segment_Efforts_Sum_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** update columns of table "segment_efforts" */
export enum Segment_Efforts_Update_Column {
  /** column name */
  ActivityId = 'activity_id',
  /** column name */
  AscentM = 'ascent_m',
  /** column name */
  AvgHr = 'avg_hr',
  /** column name */
  DescentM = 'descent_m',
  /** column name */
  DistanceM = 'distance_m',
  /** column name */
  ElapsedS = 'elapsed_s',
  /** column name */
  EndedAt = 'ended_at',
  /** column name */
  MaxHr = 'max_hr',
  /** column name */
  SegmentId = 'segment_id',
  /** column name */
  StartedAt = 'started_at'
}

export type Segment_Efforts_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Segment_Efforts_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Segment_Efforts_Set_Input>;
  /** filter the rows which have to be updated */
  where: Segment_Efforts_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Segment_Efforts_Var_Pop_Fields = {
  __typename?: 'segment_efforts_var_pop_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "segment_efforts" */
export type Segment_Efforts_Var_Pop_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Segment_Efforts_Var_Samp_Fields = {
  __typename?: 'segment_efforts_var_samp_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "segment_efforts" */
export type Segment_Efforts_Var_Samp_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Segment_Efforts_Variance_Fields = {
  __typename?: 'segment_efforts_variance_fields';
  activity_id?: Maybe<Scalars['Float']['output']>;
  ascent_m?: Maybe<Scalars['Float']['output']>;
  avg_hr?: Maybe<Scalars['Float']['output']>;
  descent_m?: Maybe<Scalars['Float']['output']>;
  distance_m?: Maybe<Scalars['Float']['output']>;
  elapsed_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  max_hr?: Maybe<Scalars['Float']['output']>;
  segment_id?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "segment_efforts" */
export type Segment_Efforts_Variance_Order_By = {
  activity_id?: InputMaybe<Order_By>;
  ascent_m?: InputMaybe<Order_By>;
  avg_hr?: InputMaybe<Order_By>;
  descent_m?: InputMaybe<Order_By>;
  distance_m?: InputMaybe<Order_By>;
  elapsed_s?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  max_hr?: InputMaybe<Order_By>;
  segment_id?: InputMaybe<Order_By>;
};

/** columns and relationships of "segments" */
export type Segments = {
  __typename?: 'segments';
  created_at: Scalars['timestamptz']['output'];
  /** An array relationship */
  efforts: Array<Segment_Efforts>;
  /** An aggregate relationship */
  efforts_aggregate: Segment_Efforts_Aggregate;
  elevation_delta_m?: Maybe<Scalars['float8']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  geom: Scalars['geometry']['output'];
  id: Scalars['bigint']['output'];
  length_m: Scalars['float8']['output'];
  name: Scalars['String']['output'];
  /** An object relationship */
  source_activity?: Maybe<Activities>;
  source_activity_id?: Maybe<Scalars['bigint']['output']>;
  sport: Scalars['String']['output'];
};


/** columns and relationships of "segments" */
export type SegmentsEffortsArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


/** columns and relationships of "segments" */
export type SegmentsEfforts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};

/** aggregated selection of "segments" */
export type Segments_Aggregate = {
  __typename?: 'segments_aggregate';
  aggregate?: Maybe<Segments_Aggregate_Fields>;
  nodes: Array<Segments>;
};

/** aggregate fields of "segments" */
export type Segments_Aggregate_Fields = {
  __typename?: 'segments_aggregate_fields';
  avg?: Maybe<Segments_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Segments_Max_Fields>;
  min?: Maybe<Segments_Min_Fields>;
  stddev?: Maybe<Segments_Stddev_Fields>;
  stddev_pop?: Maybe<Segments_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Segments_Stddev_Samp_Fields>;
  sum?: Maybe<Segments_Sum_Fields>;
  var_pop?: Maybe<Segments_Var_Pop_Fields>;
  var_samp?: Maybe<Segments_Var_Samp_Fields>;
  variance?: Maybe<Segments_Variance_Fields>;
};


/** aggregate fields of "segments" */
export type Segments_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Segments_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Segments_Avg_Fields = {
  __typename?: 'segments_avg_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "segments". All fields are combined with a logical 'AND'. */
export type Segments_Bool_Exp = {
  _and?: InputMaybe<Array<Segments_Bool_Exp>>;
  _not?: InputMaybe<Segments_Bool_Exp>;
  _or?: InputMaybe<Array<Segments_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  efforts?: InputMaybe<Segment_Efforts_Bool_Exp>;
  efforts_aggregate?: InputMaybe<Segment_Efforts_Aggregate_Bool_Exp>;
  elevation_delta_m?: InputMaybe<Float8_Comparison_Exp>;
  elevation_gain_m?: InputMaybe<Float8_Comparison_Exp>;
  geom?: InputMaybe<Geometry_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  length_m?: InputMaybe<Float8_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  source_activity?: InputMaybe<Activities_Bool_Exp>;
  source_activity_id?: InputMaybe<Bigint_Comparison_Exp>;
  sport?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "segments" */
export enum Segments_Constraint {
  /** unique or primary key constraint on columns "id" */
  SegmentsPkey = 'segments_pkey'
}

/** input type for incrementing numeric columns in table "segments" */
export type Segments_Inc_Input = {
  elevation_delta_m?: InputMaybe<Scalars['float8']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  length_m?: InputMaybe<Scalars['float8']['input']>;
  source_activity_id?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "segments" */
export type Segments_Insert_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  efforts?: InputMaybe<Segment_Efforts_Arr_Rel_Insert_Input>;
  elevation_delta_m?: InputMaybe<Scalars['float8']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  geom?: InputMaybe<Scalars['geometry']['input']>;
  length_m?: InputMaybe<Scalars['float8']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  source_activity?: InputMaybe<Activities_Obj_Rel_Insert_Input>;
  source_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Segments_Max_Fields = {
  __typename?: 'segments_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  elevation_delta_m?: Maybe<Scalars['float8']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  length_m?: Maybe<Scalars['float8']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  source_activity_id?: Maybe<Scalars['bigint']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Segments_Min_Fields = {
  __typename?: 'segments_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  elevation_delta_m?: Maybe<Scalars['float8']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  length_m?: Maybe<Scalars['float8']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  source_activity_id?: Maybe<Scalars['bigint']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "segments" */
export type Segments_Mutation_Response = {
  __typename?: 'segments_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Segments>;
};

/** input type for inserting object relation for remote table "segments" */
export type Segments_Obj_Rel_Insert_Input = {
  data: Segments_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Segments_On_Conflict>;
};

/** on_conflict condition type for table "segments" */
export type Segments_On_Conflict = {
  constraint: Segments_Constraint;
  update_columns?: Array<Segments_Update_Column>;
  where?: InputMaybe<Segments_Bool_Exp>;
};

/** Ordering options when selecting data from "segments". */
export type Segments_Order_By = {
  created_at?: InputMaybe<Order_By>;
  efforts_aggregate?: InputMaybe<Segment_Efforts_Aggregate_Order_By>;
  elevation_delta_m?: InputMaybe<Order_By>;
  elevation_gain_m?: InputMaybe<Order_By>;
  geom?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  length_m?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  source_activity?: InputMaybe<Activities_Order_By>;
  source_activity_id?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
};

/** primary key columns input for table: segments */
export type Segments_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "segments" */
export enum Segments_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ElevationDeltaM = 'elevation_delta_m',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  Geom = 'geom',
  /** column name */
  Id = 'id',
  /** column name */
  LengthM = 'length_m',
  /** column name */
  Name = 'name',
  /** column name */
  SourceActivityId = 'source_activity_id',
  /** column name */
  Sport = 'sport'
}

/** input type for updating data in table "segments" */
export type Segments_Set_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  elevation_delta_m?: InputMaybe<Scalars['float8']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  geom?: InputMaybe<Scalars['geometry']['input']>;
  length_m?: InputMaybe<Scalars['float8']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  source_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Segments_Stddev_Fields = {
  __typename?: 'segments_stddev_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Segments_Stddev_Pop_Fields = {
  __typename?: 'segments_stddev_pop_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Segments_Stddev_Samp_Fields = {
  __typename?: 'segments_stddev_samp_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "segments" */
export type Segments_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Segments_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Segments_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  elevation_delta_m?: InputMaybe<Scalars['float8']['input']>;
  elevation_gain_m?: InputMaybe<Scalars['float8']['input']>;
  geom?: InputMaybe<Scalars['geometry']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  length_m?: InputMaybe<Scalars['float8']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  source_activity_id?: InputMaybe<Scalars['bigint']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Segments_Sum_Fields = {
  __typename?: 'segments_sum_fields';
  elevation_delta_m?: Maybe<Scalars['float8']['output']>;
  elevation_gain_m?: Maybe<Scalars['float8']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  length_m?: Maybe<Scalars['float8']['output']>;
  source_activity_id?: Maybe<Scalars['bigint']['output']>;
};

/** update columns of table "segments" */
export enum Segments_Update_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ElevationDeltaM = 'elevation_delta_m',
  /** column name */
  ElevationGainM = 'elevation_gain_m',
  /** column name */
  Geom = 'geom',
  /** column name */
  LengthM = 'length_m',
  /** column name */
  Name = 'name',
  /** column name */
  SourceActivityId = 'source_activity_id',
  /** column name */
  Sport = 'sport'
}

export type Segments_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Segments_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Segments_Set_Input>;
  /** filter the rows which have to be updated */
  where: Segments_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Segments_Var_Pop_Fields = {
  __typename?: 'segments_var_pop_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Segments_Var_Samp_Fields = {
  __typename?: 'segments_var_samp_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Segments_Variance_Fields = {
  __typename?: 'segments_variance_fields';
  elevation_delta_m?: Maybe<Scalars['Float']['output']>;
  elevation_gain_m?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  length_m?: Maybe<Scalars['Float']['output']>;
  source_activity_id?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "shoes" */
export type Shoes = {
  __typename?: 'shoes';
  /** An array relationship */
  activities: Array<Activities>;
  /** An aggregate relationship */
  activities_aggregate: Activities_Aggregate;
  archived: Scalars['Boolean']['output'];
  id: Scalars['bigint']['output'];
  image_url?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  /** An object relationship */
  shoe_sport: Sports;
  sport: Scalars['String']['output'];
  starting_km: Scalars['numeric']['output'];
};


/** columns and relationships of "shoes" */
export type ShoesActivitiesArgs = {
  distinct_on?: InputMaybe<Array<Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activities_Order_By>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};


/** columns and relationships of "shoes" */
export type ShoesActivities_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activities_Order_By>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};

/** aggregated selection of "shoes" */
export type Shoes_Aggregate = {
  __typename?: 'shoes_aggregate';
  aggregate?: Maybe<Shoes_Aggregate_Fields>;
  nodes: Array<Shoes>;
};

export type Shoes_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Shoes_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Shoes_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Shoes_Aggregate_Bool_Exp_Count>;
};

export type Shoes_Aggregate_Bool_Exp_Bool_And = {
  arguments: Shoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Shoes_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Shoes_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Shoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Shoes_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Shoes_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Shoes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Shoes_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "shoes" */
export type Shoes_Aggregate_Fields = {
  __typename?: 'shoes_aggregate_fields';
  avg?: Maybe<Shoes_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Shoes_Max_Fields>;
  min?: Maybe<Shoes_Min_Fields>;
  stddev?: Maybe<Shoes_Stddev_Fields>;
  stddev_pop?: Maybe<Shoes_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Shoes_Stddev_Samp_Fields>;
  sum?: Maybe<Shoes_Sum_Fields>;
  var_pop?: Maybe<Shoes_Var_Pop_Fields>;
  var_samp?: Maybe<Shoes_Var_Samp_Fields>;
  variance?: Maybe<Shoes_Variance_Fields>;
};


/** aggregate fields of "shoes" */
export type Shoes_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Shoes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "shoes" */
export type Shoes_Aggregate_Order_By = {
  avg?: InputMaybe<Shoes_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Shoes_Max_Order_By>;
  min?: InputMaybe<Shoes_Min_Order_By>;
  stddev?: InputMaybe<Shoes_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Shoes_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Shoes_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Shoes_Sum_Order_By>;
  var_pop?: InputMaybe<Shoes_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Shoes_Var_Samp_Order_By>;
  variance?: InputMaybe<Shoes_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "shoes" */
export type Shoes_Arr_Rel_Insert_Input = {
  data: Array<Shoes_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Shoes_On_Conflict>;
};

/** aggregate avg on columns */
export type Shoes_Avg_Fields = {
  __typename?: 'shoes_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "shoes" */
export type Shoes_Avg_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "shoes". All fields are combined with a logical 'AND'. */
export type Shoes_Bool_Exp = {
  _and?: InputMaybe<Array<Shoes_Bool_Exp>>;
  _not?: InputMaybe<Shoes_Bool_Exp>;
  _or?: InputMaybe<Array<Shoes_Bool_Exp>>;
  activities?: InputMaybe<Activities_Bool_Exp>;
  activities_aggregate?: InputMaybe<Activities_Aggregate_Bool_Exp>;
  archived?: InputMaybe<Boolean_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  image_url?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  shoe_sport?: InputMaybe<Sports_Bool_Exp>;
  sport?: InputMaybe<String_Comparison_Exp>;
  starting_km?: InputMaybe<Numeric_Comparison_Exp>;
};

/** unique or primary key constraints on table "shoes" */
export enum Shoes_Constraint {
  /** unique or primary key constraint on columns "id" */
  ShoesPkey = 'shoes_pkey'
}

/** input type for incrementing numeric columns in table "shoes" */
export type Shoes_Inc_Input = {
  starting_km?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "shoes" */
export type Shoes_Insert_Input = {
  activities?: InputMaybe<Activities_Arr_Rel_Insert_Input>;
  archived?: InputMaybe<Scalars['Boolean']['input']>;
  image_url?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  shoe_sport?: InputMaybe<Sports_Obj_Rel_Insert_Input>;
  sport?: InputMaybe<Scalars['String']['input']>;
  starting_km?: InputMaybe<Scalars['numeric']['input']>;
};

/** aggregate max on columns */
export type Shoes_Max_Fields = {
  __typename?: 'shoes_max_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  image_url?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
  starting_km?: Maybe<Scalars['numeric']['output']>;
};

/** order by max() on columns of table "shoes" */
export type Shoes_Max_Order_By = {
  id?: InputMaybe<Order_By>;
  image_url?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Shoes_Min_Fields = {
  __typename?: 'shoes_min_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  image_url?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
  starting_km?: Maybe<Scalars['numeric']['output']>;
};

/** order by min() on columns of table "shoes" */
export type Shoes_Min_Order_By = {
  id?: InputMaybe<Order_By>;
  image_url?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "shoes" */
export type Shoes_Mutation_Response = {
  __typename?: 'shoes_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Shoes>;
};

/** input type for inserting object relation for remote table "shoes" */
export type Shoes_Obj_Rel_Insert_Input = {
  data: Shoes_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Shoes_On_Conflict>;
};

/** on_conflict condition type for table "shoes" */
export type Shoes_On_Conflict = {
  constraint: Shoes_Constraint;
  update_columns?: Array<Shoes_Update_Column>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};

/** Ordering options when selecting data from "shoes". */
export type Shoes_Order_By = {
  activities_aggregate?: InputMaybe<Activities_Aggregate_Order_By>;
  archived?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  image_url?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  shoe_sport?: InputMaybe<Sports_Order_By>;
  sport?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** primary key columns input for table: shoes */
export type Shoes_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "shoes" */
export enum Shoes_Select_Column {
  /** column name */
  Archived = 'archived',
  /** column name */
  Id = 'id',
  /** column name */
  ImageUrl = 'image_url',
  /** column name */
  Name = 'name',
  /** column name */
  Sport = 'sport',
  /** column name */
  StartingKm = 'starting_km'
}

/** select "shoes_aggregate_bool_exp_bool_and_arguments_columns" columns of table "shoes" */
export enum Shoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  Archived = 'archived'
}

/** select "shoes_aggregate_bool_exp_bool_or_arguments_columns" columns of table "shoes" */
export enum Shoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  Archived = 'archived'
}

/** input type for updating data in table "shoes" */
export type Shoes_Set_Input = {
  archived?: InputMaybe<Scalars['Boolean']['input']>;
  image_url?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
  starting_km?: InputMaybe<Scalars['numeric']['input']>;
};

/** aggregate stddev on columns */
export type Shoes_Stddev_Fields = {
  __typename?: 'shoes_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "shoes" */
export type Shoes_Stddev_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Shoes_Stddev_Pop_Fields = {
  __typename?: 'shoes_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "shoes" */
export type Shoes_Stddev_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Shoes_Stddev_Samp_Fields = {
  __typename?: 'shoes_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "shoes" */
export type Shoes_Stddev_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "shoes" */
export type Shoes_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Shoes_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Shoes_Stream_Cursor_Value_Input = {
  archived?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  image_url?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
  starting_km?: InputMaybe<Scalars['numeric']['input']>;
};

/** aggregate sum on columns */
export type Shoes_Sum_Fields = {
  __typename?: 'shoes_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  starting_km?: Maybe<Scalars['numeric']['output']>;
};

/** order by sum() on columns of table "shoes" */
export type Shoes_Sum_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** update columns of table "shoes" */
export enum Shoes_Update_Column {
  /** column name */
  Archived = 'archived',
  /** column name */
  ImageUrl = 'image_url',
  /** column name */
  Name = 'name',
  /** column name */
  Sport = 'sport',
  /** column name */
  StartingKm = 'starting_km'
}

export type Shoes_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Shoes_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Shoes_Set_Input>;
  /** filter the rows which have to be updated */
  where: Shoes_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Shoes_Var_Pop_Fields = {
  __typename?: 'shoes_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "shoes" */
export type Shoes_Var_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Shoes_Var_Samp_Fields = {
  __typename?: 'shoes_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "shoes" */
export type Shoes_Var_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Shoes_Variance_Fields = {
  __typename?: 'shoes_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
  starting_km?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "shoes" */
export type Shoes_Variance_Order_By = {
  id?: InputMaybe<Order_By>;
  starting_km?: InputMaybe<Order_By>;
};

/** columns and relationships of "sleep" */
export type Sleep = {
  __typename?: 'sleep';
  avg_hrv?: Maybe<Scalars['float8']['output']>;
  awake_s?: Maybe<Scalars['Int']['output']>;
  calendar_date: Scalars['date']['output'];
  deep_sleep_s?: Maybe<Scalars['Int']['output']>;
  end_time?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['bigint']['output'];
  light_sleep_s?: Maybe<Scalars['Int']['output']>;
  rem_sleep_s?: Maybe<Scalars['Int']['output']>;
  resting_hr?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  total_sleep_s?: Maybe<Scalars['Int']['output']>;
};

/** aggregated selection of "sleep" */
export type Sleep_Aggregate = {
  __typename?: 'sleep_aggregate';
  aggregate?: Maybe<Sleep_Aggregate_Fields>;
  nodes: Array<Sleep>;
};

/** aggregate fields of "sleep" */
export type Sleep_Aggregate_Fields = {
  __typename?: 'sleep_aggregate_fields';
  avg?: Maybe<Sleep_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Sleep_Max_Fields>;
  min?: Maybe<Sleep_Min_Fields>;
  stddev?: Maybe<Sleep_Stddev_Fields>;
  stddev_pop?: Maybe<Sleep_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Sleep_Stddev_Samp_Fields>;
  sum?: Maybe<Sleep_Sum_Fields>;
  var_pop?: Maybe<Sleep_Var_Pop_Fields>;
  var_samp?: Maybe<Sleep_Var_Samp_Fields>;
  variance?: Maybe<Sleep_Variance_Fields>;
};


/** aggregate fields of "sleep" */
export type Sleep_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Sleep_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Sleep_Avg_Fields = {
  __typename?: 'sleep_avg_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "sleep". All fields are combined with a logical 'AND'. */
export type Sleep_Bool_Exp = {
  _and?: InputMaybe<Array<Sleep_Bool_Exp>>;
  _not?: InputMaybe<Sleep_Bool_Exp>;
  _or?: InputMaybe<Array<Sleep_Bool_Exp>>;
  avg_hrv?: InputMaybe<Float8_Comparison_Exp>;
  awake_s?: InputMaybe<Int_Comparison_Exp>;
  calendar_date?: InputMaybe<Date_Comparison_Exp>;
  deep_sleep_s?: InputMaybe<Int_Comparison_Exp>;
  end_time?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  light_sleep_s?: InputMaybe<Int_Comparison_Exp>;
  rem_sleep_s?: InputMaybe<Int_Comparison_Exp>;
  resting_hr?: InputMaybe<Int_Comparison_Exp>;
  sleep_score?: InputMaybe<Int_Comparison_Exp>;
  start_time?: InputMaybe<Timestamptz_Comparison_Exp>;
  synced_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  total_sleep_s?: InputMaybe<Int_Comparison_Exp>;
};

/** unique or primary key constraints on table "sleep" */
export enum Sleep_Constraint {
  /** unique or primary key constraint on columns "calendar_date" */
  SleepCalendarDateKey = 'sleep_calendar_date_key',
  /** unique or primary key constraint on columns "id" */
  SleepPkey = 'sleep_pkey'
}

/** input type for incrementing numeric columns in table "sleep" */
export type Sleep_Inc_Input = {
  avg_hrv?: InputMaybe<Scalars['float8']['input']>;
  awake_s?: InputMaybe<Scalars['Int']['input']>;
  deep_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  light_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  rem_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  resting_hr?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  total_sleep_s?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "sleep" */
export type Sleep_Insert_Input = {
  avg_hrv?: InputMaybe<Scalars['float8']['input']>;
  awake_s?: InputMaybe<Scalars['Int']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  deep_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  end_time?: InputMaybe<Scalars['timestamptz']['input']>;
  light_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  rem_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  resting_hr?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  total_sleep_s?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate max on columns */
export type Sleep_Max_Fields = {
  __typename?: 'sleep_max_fields';
  avg_hrv?: Maybe<Scalars['float8']['output']>;
  awake_s?: Maybe<Scalars['Int']['output']>;
  calendar_date?: Maybe<Scalars['date']['output']>;
  deep_sleep_s?: Maybe<Scalars['Int']['output']>;
  end_time?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  light_sleep_s?: Maybe<Scalars['Int']['output']>;
  rem_sleep_s?: Maybe<Scalars['Int']['output']>;
  resting_hr?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  total_sleep_s?: Maybe<Scalars['Int']['output']>;
};

/** aggregate min on columns */
export type Sleep_Min_Fields = {
  __typename?: 'sleep_min_fields';
  avg_hrv?: Maybe<Scalars['float8']['output']>;
  awake_s?: Maybe<Scalars['Int']['output']>;
  calendar_date?: Maybe<Scalars['date']['output']>;
  deep_sleep_s?: Maybe<Scalars['Int']['output']>;
  end_time?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  light_sleep_s?: Maybe<Scalars['Int']['output']>;
  rem_sleep_s?: Maybe<Scalars['Int']['output']>;
  resting_hr?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  start_time?: Maybe<Scalars['timestamptz']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  total_sleep_s?: Maybe<Scalars['Int']['output']>;
};

/** response of any mutation on the table "sleep" */
export type Sleep_Mutation_Response = {
  __typename?: 'sleep_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Sleep>;
};

/** on_conflict condition type for table "sleep" */
export type Sleep_On_Conflict = {
  constraint: Sleep_Constraint;
  update_columns?: Array<Sleep_Update_Column>;
  where?: InputMaybe<Sleep_Bool_Exp>;
};

/** Ordering options when selecting data from "sleep". */
export type Sleep_Order_By = {
  avg_hrv?: InputMaybe<Order_By>;
  awake_s?: InputMaybe<Order_By>;
  calendar_date?: InputMaybe<Order_By>;
  deep_sleep_s?: InputMaybe<Order_By>;
  end_time?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  light_sleep_s?: InputMaybe<Order_By>;
  rem_sleep_s?: InputMaybe<Order_By>;
  resting_hr?: InputMaybe<Order_By>;
  sleep_score?: InputMaybe<Order_By>;
  start_time?: InputMaybe<Order_By>;
  synced_at?: InputMaybe<Order_By>;
  total_sleep_s?: InputMaybe<Order_By>;
};

/** primary key columns input for table: sleep */
export type Sleep_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "sleep" */
export enum Sleep_Select_Column {
  /** column name */
  AvgHrv = 'avg_hrv',
  /** column name */
  AwakeS = 'awake_s',
  /** column name */
  CalendarDate = 'calendar_date',
  /** column name */
  DeepSleepS = 'deep_sleep_s',
  /** column name */
  EndTime = 'end_time',
  /** column name */
  Id = 'id',
  /** column name */
  LightSleepS = 'light_sleep_s',
  /** column name */
  RemSleepS = 'rem_sleep_s',
  /** column name */
  RestingHr = 'resting_hr',
  /** column name */
  SleepScore = 'sleep_score',
  /** column name */
  StartTime = 'start_time',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  TotalSleepS = 'total_sleep_s'
}

/** input type for updating data in table "sleep" */
export type Sleep_Set_Input = {
  avg_hrv?: InputMaybe<Scalars['float8']['input']>;
  awake_s?: InputMaybe<Scalars['Int']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  deep_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  end_time?: InputMaybe<Scalars['timestamptz']['input']>;
  light_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  rem_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  resting_hr?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  total_sleep_s?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate stddev on columns */
export type Sleep_Stddev_Fields = {
  __typename?: 'sleep_stddev_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Sleep_Stddev_Pop_Fields = {
  __typename?: 'sleep_stddev_pop_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Sleep_Stddev_Samp_Fields = {
  __typename?: 'sleep_stddev_samp_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "sleep" */
export type Sleep_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Sleep_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Sleep_Stream_Cursor_Value_Input = {
  avg_hrv?: InputMaybe<Scalars['float8']['input']>;
  awake_s?: InputMaybe<Scalars['Int']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  deep_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  end_time?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  light_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  rem_sleep_s?: InputMaybe<Scalars['Int']['input']>;
  resting_hr?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  start_time?: InputMaybe<Scalars['timestamptz']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  total_sleep_s?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Sleep_Sum_Fields = {
  __typename?: 'sleep_sum_fields';
  avg_hrv?: Maybe<Scalars['float8']['output']>;
  awake_s?: Maybe<Scalars['Int']['output']>;
  deep_sleep_s?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  light_sleep_s?: Maybe<Scalars['Int']['output']>;
  rem_sleep_s?: Maybe<Scalars['Int']['output']>;
  resting_hr?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  total_sleep_s?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "sleep" */
export enum Sleep_Update_Column {
  /** column name */
  AvgHrv = 'avg_hrv',
  /** column name */
  AwakeS = 'awake_s',
  /** column name */
  CalendarDate = 'calendar_date',
  /** column name */
  DeepSleepS = 'deep_sleep_s',
  /** column name */
  EndTime = 'end_time',
  /** column name */
  LightSleepS = 'light_sleep_s',
  /** column name */
  RemSleepS = 'rem_sleep_s',
  /** column name */
  RestingHr = 'resting_hr',
  /** column name */
  SleepScore = 'sleep_score',
  /** column name */
  StartTime = 'start_time',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  TotalSleepS = 'total_sleep_s'
}

export type Sleep_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Sleep_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Sleep_Set_Input>;
  /** filter the rows which have to be updated */
  where: Sleep_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Sleep_Var_Pop_Fields = {
  __typename?: 'sleep_var_pop_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Sleep_Var_Samp_Fields = {
  __typename?: 'sleep_var_samp_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Sleep_Variance_Fields = {
  __typename?: 'sleep_variance_fields';
  avg_hrv?: Maybe<Scalars['Float']['output']>;
  awake_s?: Maybe<Scalars['Float']['output']>;
  deep_sleep_s?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  light_sleep_s?: Maybe<Scalars['Float']['output']>;
  rem_sleep_s?: Maybe<Scalars['Float']['output']>;
  resting_hr?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  total_sleep_s?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to compare columns of type "smallint". All fields are combined with logical 'AND'. */
export type Smallint_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['smallint']['input']>;
  _gt?: InputMaybe<Scalars['smallint']['input']>;
  _gte?: InputMaybe<Scalars['smallint']['input']>;
  _in?: InputMaybe<Array<Scalars['smallint']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['smallint']['input']>;
  _lte?: InputMaybe<Scalars['smallint']['input']>;
  _neq?: InputMaybe<Scalars['smallint']['input']>;
  _nin?: InputMaybe<Array<Scalars['smallint']['input']>>;
};

/** columns and relationships of "sports" */
export type Sports = {
  __typename?: 'sports';
  /** An array relationship */
  day_plans: Array<Day_Plans>;
  /** An aggregate relationship */
  day_plans_aggregate: Day_Plans_Aggregate;
  label: Scalars['String']['output'];
  /** An array relationship */
  shoes: Array<Shoes>;
  /** An aggregate relationship */
  shoes_aggregate: Shoes_Aggregate;
  sort_order: Scalars['Int']['output'];
  value: Scalars['String']['output'];
  /** An array relationship */
  week_objectives: Array<Week_Objectives>;
  /** An aggregate relationship */
  week_objectives_aggregate: Week_Objectives_Aggregate;
};


/** columns and relationships of "sports" */
export type SportsDay_PlansArgs = {
  distinct_on?: InputMaybe<Array<Day_Plans_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Day_Plans_Order_By>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


/** columns and relationships of "sports" */
export type SportsDay_Plans_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Day_Plans_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Day_Plans_Order_By>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


/** columns and relationships of "sports" */
export type SportsShoesArgs = {
  distinct_on?: InputMaybe<Array<Shoes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shoes_Order_By>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


/** columns and relationships of "sports" */
export type SportsShoes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Shoes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shoes_Order_By>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


/** columns and relationships of "sports" */
export type SportsWeek_ObjectivesArgs = {
  distinct_on?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Objectives_Order_By>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};


/** columns and relationships of "sports" */
export type SportsWeek_Objectives_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Objectives_Order_By>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};

/** aggregated selection of "sports" */
export type Sports_Aggregate = {
  __typename?: 'sports_aggregate';
  aggregate?: Maybe<Sports_Aggregate_Fields>;
  nodes: Array<Sports>;
};

/** aggregate fields of "sports" */
export type Sports_Aggregate_Fields = {
  __typename?: 'sports_aggregate_fields';
  avg?: Maybe<Sports_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Sports_Max_Fields>;
  min?: Maybe<Sports_Min_Fields>;
  stddev?: Maybe<Sports_Stddev_Fields>;
  stddev_pop?: Maybe<Sports_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Sports_Stddev_Samp_Fields>;
  sum?: Maybe<Sports_Sum_Fields>;
  var_pop?: Maybe<Sports_Var_Pop_Fields>;
  var_samp?: Maybe<Sports_Var_Samp_Fields>;
  variance?: Maybe<Sports_Variance_Fields>;
};


/** aggregate fields of "sports" */
export type Sports_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Sports_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Sports_Avg_Fields = {
  __typename?: 'sports_avg_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "sports". All fields are combined with a logical 'AND'. */
export type Sports_Bool_Exp = {
  _and?: InputMaybe<Array<Sports_Bool_Exp>>;
  _not?: InputMaybe<Sports_Bool_Exp>;
  _or?: InputMaybe<Array<Sports_Bool_Exp>>;
  day_plans?: InputMaybe<Day_Plans_Bool_Exp>;
  day_plans_aggregate?: InputMaybe<Day_Plans_Aggregate_Bool_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  shoes?: InputMaybe<Shoes_Bool_Exp>;
  shoes_aggregate?: InputMaybe<Shoes_Aggregate_Bool_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
  value?: InputMaybe<String_Comparison_Exp>;
  week_objectives?: InputMaybe<Week_Objectives_Bool_Exp>;
  week_objectives_aggregate?: InputMaybe<Week_Objectives_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "sports" */
export enum Sports_Constraint {
  /** unique or primary key constraint on columns "value" */
  SportsPkey = 'sports_pkey',
  /** unique or primary key constraint on columns "sort_order" */
  SportsSortOrderKey = 'sports_sort_order_key'
}

/** input type for incrementing numeric columns in table "sports" */
export type Sports_Inc_Input = {
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "sports" */
export type Sports_Insert_Input = {
  day_plans?: InputMaybe<Day_Plans_Arr_Rel_Insert_Input>;
  label?: InputMaybe<Scalars['String']['input']>;
  shoes?: InputMaybe<Shoes_Arr_Rel_Insert_Input>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
  week_objectives?: InputMaybe<Week_Objectives_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Sports_Max_Fields = {
  __typename?: 'sports_max_fields';
  label?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Sports_Min_Fields = {
  __typename?: 'sports_min_fields';
  label?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "sports" */
export type Sports_Mutation_Response = {
  __typename?: 'sports_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Sports>;
};

/** input type for inserting object relation for remote table "sports" */
export type Sports_Obj_Rel_Insert_Input = {
  data: Sports_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Sports_On_Conflict>;
};

/** on_conflict condition type for table "sports" */
export type Sports_On_Conflict = {
  constraint: Sports_Constraint;
  update_columns?: Array<Sports_Update_Column>;
  where?: InputMaybe<Sports_Bool_Exp>;
};

/** Ordering options when selecting data from "sports". */
export type Sports_Order_By = {
  day_plans_aggregate?: InputMaybe<Day_Plans_Aggregate_Order_By>;
  label?: InputMaybe<Order_By>;
  shoes_aggregate?: InputMaybe<Shoes_Aggregate_Order_By>;
  sort_order?: InputMaybe<Order_By>;
  value?: InputMaybe<Order_By>;
  week_objectives_aggregate?: InputMaybe<Week_Objectives_Aggregate_Order_By>;
};

/** primary key columns input for table: sports */
export type Sports_Pk_Columns_Input = {
  value: Scalars['String']['input'];
};

/** select columns of table "sports" */
export enum Sports_Select_Column {
  /** column name */
  Label = 'label',
  /** column name */
  SortOrder = 'sort_order',
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "sports" */
export type Sports_Set_Input = {
  label?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Sports_Stddev_Fields = {
  __typename?: 'sports_stddev_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Sports_Stddev_Pop_Fields = {
  __typename?: 'sports_stddev_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Sports_Stddev_Samp_Fields = {
  __typename?: 'sports_stddev_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "sports" */
export type Sports_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Sports_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Sports_Stream_Cursor_Value_Input = {
  label?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Sports_Sum_Fields = {
  __typename?: 'sports_sum_fields';
  sort_order?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "sports" */
export enum Sports_Update_Column {
  /** column name */
  Label = 'label',
  /** column name */
  SortOrder = 'sort_order',
  /** column name */
  Value = 'value'
}

export type Sports_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Sports_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Sports_Set_Input>;
  /** filter the rows which have to be updated */
  where: Sports_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Sports_Var_Pop_Fields = {
  __typename?: 'sports_var_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Sports_Var_Samp_Fields = {
  __typename?: 'sports_var_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Sports_Variance_Fields = {
  __typename?: 'sports_variance_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

export type St_D_Within_Geography_Input = {
  distance: Scalars['Float']['input'];
  from: Scalars['geography']['input'];
  use_spheroid?: InputMaybe<Scalars['Boolean']['input']>;
};

export type St_D_Within_Input = {
  distance: Scalars['Float']['input'];
  from: Scalars['geometry']['input'];
};

export type Subscription_Root = {
  __typename?: 'subscription_root';
  /** An array relationship */
  activities: Array<Activities>;
  /** An aggregate relationship */
  activities_aggregate: Activities_Aggregate;
  /** fetch data from the table: "activities" using primary key columns */
  activities_by_pk?: Maybe<Activities>;
  /** fetch data from the table in a streaming manner: "activities" */
  activities_stream: Array<Activities>;
  /** fetch data from the table: "activity_gap" */
  activity_gap: Array<Activity_Gap>;
  /** fetch aggregated fields from the table: "activity_gap" */
  activity_gap_aggregate: Activity_Gap_Aggregate;
  /** fetch data from the table in a streaming manner: "activity_gap" */
  activity_gap_stream: Array<Activity_Gap>;
  /** fetch data from the table: "activity_samples" */
  activity_samples: Array<Activity_Samples>;
  /** fetch aggregated fields from the table: "activity_samples" */
  activity_samples_aggregate: Activity_Samples_Aggregate;
  /** fetch data from the table: "activity_samples" using primary key columns */
  activity_samples_by_pk?: Maybe<Activity_Samples>;
  /** fetch data from the table in a streaming manner: "activity_samples" */
  activity_samples_stream: Array<Activity_Samples>;
  /** An array relationship */
  activity_streams: Array<Activity_Streams>;
  /** An aggregate relationship */
  activity_streams_aggregate: Activity_Streams_Aggregate;
  /** fetch data from the table: "activity_streams" using primary key columns */
  activity_streams_by_pk?: Maybe<Activity_Streams>;
  /** fetch data from the table in a streaming manner: "activity_streams" */
  activity_streams_stream: Array<Activity_Streams>;
  /** fetch data from the table: "auth.oauth2_auth_requests" using primary key columns */
  authOauth2AuthRequest?: Maybe<AuthOauth2AuthRequests>;
  /** fetch data from the table: "auth.oauth2_auth_requests" */
  authOauth2AuthRequests: Array<AuthOauth2AuthRequests>;
  /** fetch aggregated fields from the table: "auth.oauth2_auth_requests" */
  authOauth2AuthRequestsAggregate: AuthOauth2AuthRequests_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.oauth2_auth_requests" */
  authOauth2AuthRequests_stream: Array<AuthOauth2AuthRequests>;
  /** fetch data from the table: "auth.oauth2_authorization_codes" using primary key columns */
  authOauth2AuthorizationCode?: Maybe<AuthOauth2AuthorizationCodes>;
  /** fetch data from the table: "auth.oauth2_authorization_codes" */
  authOauth2AuthorizationCodes: Array<AuthOauth2AuthorizationCodes>;
  /** fetch aggregated fields from the table: "auth.oauth2_authorization_codes" */
  authOauth2AuthorizationCodesAggregate: AuthOauth2AuthorizationCodes_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.oauth2_authorization_codes" */
  authOauth2AuthorizationCodes_stream: Array<AuthOauth2AuthorizationCodes>;
  /** fetch data from the table: "auth.oauth2_clients" using primary key columns */
  authOauth2Client?: Maybe<AuthOauth2Clients>;
  /** fetch data from the table: "auth.oauth2_clients" */
  authOauth2Clients: Array<AuthOauth2Clients>;
  /** fetch aggregated fields from the table: "auth.oauth2_clients" */
  authOauth2ClientsAggregate: AuthOauth2Clients_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.oauth2_clients" */
  authOauth2Clients_stream: Array<AuthOauth2Clients>;
  /** fetch data from the table: "auth.oauth2_refresh_tokens" using primary key columns */
  authOauth2RefreshToken?: Maybe<AuthOauth2RefreshTokens>;
  /** fetch data from the table: "auth.oauth2_refresh_tokens" */
  authOauth2RefreshTokens: Array<AuthOauth2RefreshTokens>;
  /** fetch aggregated fields from the table: "auth.oauth2_refresh_tokens" */
  authOauth2RefreshTokensAggregate: AuthOauth2RefreshTokens_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.oauth2_refresh_tokens" */
  authOauth2RefreshTokens_stream: Array<AuthOauth2RefreshTokens>;
  /** fetch data from the table: "auth.providers" using primary key columns */
  authProvider?: Maybe<AuthProviders>;
  /** fetch data from the table: "auth.provider_requests" using primary key columns */
  authProviderRequest?: Maybe<AuthProviderRequests>;
  /** fetch data from the table: "auth.provider_requests" */
  authProviderRequests: Array<AuthProviderRequests>;
  /** fetch aggregated fields from the table: "auth.provider_requests" */
  authProviderRequestsAggregate: AuthProviderRequests_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.provider_requests" */
  authProviderRequests_stream: Array<AuthProviderRequests>;
  /** fetch data from the table: "auth.providers" */
  authProviders: Array<AuthProviders>;
  /** fetch aggregated fields from the table: "auth.providers" */
  authProvidersAggregate: AuthProviders_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.providers" */
  authProviders_stream: Array<AuthProviders>;
  /** fetch data from the table: "auth.refresh_tokens" using primary key columns */
  authRefreshToken?: Maybe<AuthRefreshTokens>;
  /** fetch data from the table: "auth.refresh_token_types" using primary key columns */
  authRefreshTokenType?: Maybe<AuthRefreshTokenTypes>;
  /** fetch data from the table: "auth.refresh_token_types" */
  authRefreshTokenTypes: Array<AuthRefreshTokenTypes>;
  /** fetch aggregated fields from the table: "auth.refresh_token_types" */
  authRefreshTokenTypesAggregate: AuthRefreshTokenTypes_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.refresh_token_types" */
  authRefreshTokenTypes_stream: Array<AuthRefreshTokenTypes>;
  /** fetch data from the table: "auth.refresh_tokens" */
  authRefreshTokens: Array<AuthRefreshTokens>;
  /** fetch aggregated fields from the table: "auth.refresh_tokens" */
  authRefreshTokensAggregate: AuthRefreshTokens_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.refresh_tokens" */
  authRefreshTokens_stream: Array<AuthRefreshTokens>;
  /** fetch data from the table: "auth.roles" using primary key columns */
  authRole?: Maybe<AuthRoles>;
  /** fetch data from the table: "auth.roles" */
  authRoles: Array<AuthRoles>;
  /** fetch aggregated fields from the table: "auth.roles" */
  authRolesAggregate: AuthRoles_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.roles" */
  authRoles_stream: Array<AuthRoles>;
  /** fetch data from the table: "auth.user_providers" using primary key columns */
  authUserProvider?: Maybe<AuthUserProviders>;
  /** fetch data from the table: "auth.user_providers" */
  authUserProviders: Array<AuthUserProviders>;
  /** fetch aggregated fields from the table: "auth.user_providers" */
  authUserProvidersAggregate: AuthUserProviders_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.user_providers" */
  authUserProviders_stream: Array<AuthUserProviders>;
  /** fetch data from the table: "auth.user_roles" using primary key columns */
  authUserRole?: Maybe<AuthUserRoles>;
  /** fetch data from the table: "auth.user_roles" */
  authUserRoles: Array<AuthUserRoles>;
  /** fetch aggregated fields from the table: "auth.user_roles" */
  authUserRolesAggregate: AuthUserRoles_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.user_roles" */
  authUserRoles_stream: Array<AuthUserRoles>;
  /** fetch data from the table: "auth.user_security_keys" using primary key columns */
  authUserSecurityKey?: Maybe<AuthUserSecurityKeys>;
  /** fetch data from the table: "auth.user_security_keys" */
  authUserSecurityKeys: Array<AuthUserSecurityKeys>;
  /** fetch aggregated fields from the table: "auth.user_security_keys" */
  authUserSecurityKeysAggregate: AuthUserSecurityKeys_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.user_security_keys" */
  authUserSecurityKeys_stream: Array<AuthUserSecurityKeys>;
  /** fetch data from the table: "auth.pkce_authorization_codes" */
  auth_pkce_authorization_codes: Array<Auth_Pkce_Authorization_Codes>;
  /** fetch aggregated fields from the table: "auth.pkce_authorization_codes" */
  auth_pkce_authorization_codes_aggregate: Auth_Pkce_Authorization_Codes_Aggregate;
  /** fetch data from the table: "auth.pkce_authorization_codes" using primary key columns */
  auth_pkce_authorization_codes_by_pk?: Maybe<Auth_Pkce_Authorization_Codes>;
  /** fetch data from the table in a streaming manner: "auth.pkce_authorization_codes" */
  auth_pkce_authorization_codes_stream: Array<Auth_Pkce_Authorization_Codes>;
  /** fetch data from the table: "storage.buckets" using primary key columns */
  bucket?: Maybe<Buckets>;
  /** fetch data from the table: "storage.buckets" */
  buckets: Array<Buckets>;
  /** fetch aggregated fields from the table: "storage.buckets" */
  bucketsAggregate: Buckets_Aggregate;
  /** fetch data from the table in a streaming manner: "storage.buckets" */
  buckets_stream: Array<Buckets>;
  /** fetch data from the table: "daily_hrv" */
  daily_hrv: Array<Daily_Hrv>;
  /** fetch aggregated fields from the table: "daily_hrv" */
  daily_hrv_aggregate: Daily_Hrv_Aggregate;
  /** fetch data from the table: "daily_hrv" using primary key columns */
  daily_hrv_by_pk?: Maybe<Daily_Hrv>;
  /** fetch data from the table in a streaming manner: "daily_hrv" */
  daily_hrv_stream: Array<Daily_Hrv>;
  /** An array relationship */
  day_plans: Array<Day_Plans>;
  /** An aggregate relationship */
  day_plans_aggregate: Day_Plans_Aggregate;
  /** fetch data from the table: "day_plans" using primary key columns */
  day_plans_by_pk?: Maybe<Day_Plans>;
  /** fetch data from the table in a streaming manner: "day_plans" */
  day_plans_stream: Array<Day_Plans>;
  /** fetch data from the table: "exercises" */
  exercises: Array<Exercises>;
  /** fetch aggregated fields from the table: "exercises" */
  exercises_aggregate: Exercises_Aggregate;
  /** fetch data from the table: "exercises" using primary key columns */
  exercises_by_pk?: Maybe<Exercises>;
  /** fetch data from the table in a streaming manner: "exercises" */
  exercises_stream: Array<Exercises>;
  /** fetch data from the table: "storage.files" using primary key columns */
  file?: Maybe<Files>;
  /** An array relationship */
  files: Array<Files>;
  /** fetch aggregated fields from the table: "storage.files" */
  filesAggregate: Files_Aggregate;
  /** fetch data from the table in a streaming manner: "storage.files" */
  files_stream: Array<Files>;
  /** fetch data from the table: "food_options" */
  food_options: Array<Food_Options>;
  /** fetch aggregated fields from the table: "food_options" */
  food_options_aggregate: Food_Options_Aggregate;
  /** fetch data from the table in a streaming manner: "food_options" */
  food_options_stream: Array<Food_Options>;
  /** fetch data from the table: "gap_curve" */
  gap_curve: Array<Gap_Curve>;
  /** fetch aggregated fields from the table: "gap_curve" */
  gap_curve_aggregate: Gap_Curve_Aggregate;
  /** fetch data from the table in a streaming manner: "gap_curve" */
  gap_curve_stream: Array<Gap_Curve>;
  /** fetch data from the table: "gap_trend" */
  gap_trend: Array<Gap_Trend>;
  /** fetch aggregated fields from the table: "gap_trend" */
  gap_trend_aggregate: Gap_Trend_Aggregate;
  /** fetch data from the table in a streaming manner: "gap_trend" */
  gap_trend_stream: Array<Gap_Trend>;
  /** fetch data from the table: "journal_entries" */
  journal_entries: Array<Journal_Entries>;
  /** fetch aggregated fields from the table: "journal_entries" */
  journal_entries_aggregate: Journal_Entries_Aggregate;
  /** fetch data from the table: "journal_entries" using primary key columns */
  journal_entries_by_pk?: Maybe<Journal_Entries>;
  /** fetch data from the table in a streaming manner: "journal_entries" */
  journal_entries_stream: Array<Journal_Entries>;
  /** fetch data from the table: "journal_kinds" */
  journal_kinds: Array<Journal_Kinds>;
  /** fetch aggregated fields from the table: "journal_kinds" */
  journal_kinds_aggregate: Journal_Kinds_Aggregate;
  /** fetch data from the table: "journal_kinds" using primary key columns */
  journal_kinds_by_pk?: Maybe<Journal_Kinds>;
  /** fetch data from the table in a streaming manner: "journal_kinds" */
  journal_kinds_stream: Array<Journal_Kinds>;
  /** fetch data from the table: "races" */
  races: Array<Races>;
  /** fetch aggregated fields from the table: "races" */
  races_aggregate: Races_Aggregate;
  /** fetch data from the table: "races" using primary key columns */
  races_by_pk?: Maybe<Races>;
  /** fetch data from the table in a streaming manner: "races" */
  races_stream: Array<Races>;
  /** fetch data from the table: "seasons" */
  seasons: Array<Seasons>;
  /** fetch aggregated fields from the table: "seasons" */
  seasons_aggregate: Seasons_Aggregate;
  /** fetch data from the table: "seasons" using primary key columns */
  seasons_by_pk?: Maybe<Seasons>;
  /** fetch data from the table in a streaming manner: "seasons" */
  seasons_stream: Array<Seasons>;
  /** An array relationship */
  segment_efforts: Array<Segment_Efforts>;
  /** An aggregate relationship */
  segment_efforts_aggregate: Segment_Efforts_Aggregate;
  /** fetch data from the table: "segment_efforts" using primary key columns */
  segment_efforts_by_pk?: Maybe<Segment_Efforts>;
  /** fetch data from the table in a streaming manner: "segment_efforts" */
  segment_efforts_stream: Array<Segment_Efforts>;
  /** fetch data from the table: "segments" */
  segments: Array<Segments>;
  /** fetch aggregated fields from the table: "segments" */
  segments_aggregate: Segments_Aggregate;
  /** fetch data from the table: "segments" using primary key columns */
  segments_by_pk?: Maybe<Segments>;
  /** fetch data from the table in a streaming manner: "segments" */
  segments_stream: Array<Segments>;
  /** An array relationship */
  shoes: Array<Shoes>;
  /** An aggregate relationship */
  shoes_aggregate: Shoes_Aggregate;
  /** fetch data from the table: "shoes" using primary key columns */
  shoes_by_pk?: Maybe<Shoes>;
  /** fetch data from the table in a streaming manner: "shoes" */
  shoes_stream: Array<Shoes>;
  /** fetch data from the table: "sleep" */
  sleep: Array<Sleep>;
  /** fetch aggregated fields from the table: "sleep" */
  sleep_aggregate: Sleep_Aggregate;
  /** fetch data from the table: "sleep" using primary key columns */
  sleep_by_pk?: Maybe<Sleep>;
  /** fetch data from the table in a streaming manner: "sleep" */
  sleep_stream: Array<Sleep>;
  /** fetch data from the table: "sports" */
  sports: Array<Sports>;
  /** fetch aggregated fields from the table: "sports" */
  sports_aggregate: Sports_Aggregate;
  /** fetch data from the table: "sports" using primary key columns */
  sports_by_pk?: Maybe<Sports>;
  /** fetch data from the table in a streaming manner: "sports" */
  sports_stream: Array<Sports>;
  /** An array relationship */
  training_blocks: Array<Training_Blocks>;
  /** An aggregate relationship */
  training_blocks_aggregate: Training_Blocks_Aggregate;
  /** fetch data from the table: "training_blocks" using primary key columns */
  training_blocks_by_pk?: Maybe<Training_Blocks>;
  /** fetch data from the table in a streaming manner: "training_blocks" */
  training_blocks_stream: Array<Training_Blocks>;
  /** fetch data from the table: "training_periods" */
  training_periods: Array<Training_Periods>;
  /** fetch aggregated fields from the table: "training_periods" */
  training_periods_aggregate: Training_Periods_Aggregate;
  /** fetch data from the table: "training_periods" using primary key columns */
  training_periods_by_pk?: Maybe<Training_Periods>;
  /** fetch data from the table in a streaming manner: "training_periods" */
  training_periods_stream: Array<Training_Periods>;
  /** fetch data from the table: "training_readiness" */
  training_readiness: Array<Training_Readiness>;
  /** fetch aggregated fields from the table: "training_readiness" */
  training_readiness_aggregate: Training_Readiness_Aggregate;
  /** fetch data from the table: "training_readiness" using primary key columns */
  training_readiness_by_pk?: Maybe<Training_Readiness>;
  /** fetch data from the table in a streaming manner: "training_readiness" */
  training_readiness_stream: Array<Training_Readiness>;
  /** fetch data from the table: "training_weeks" */
  training_weeks: Array<Training_Weeks>;
  /** fetch aggregated fields from the table: "training_weeks" */
  training_weeks_aggregate: Training_Weeks_Aggregate;
  /** fetch data from the table: "training_weeks" using primary key columns */
  training_weeks_by_pk?: Maybe<Training_Weeks>;
  /** fetch data from the table in a streaming manner: "training_weeks" */
  training_weeks_stream: Array<Training_Weeks>;
  /** fetch data from the table: "auth.users" using primary key columns */
  user?: Maybe<Users>;
  /** fetch data from the table: "auth.users" */
  users: Array<Users>;
  /** fetch aggregated fields from the table: "auth.users" */
  usersAggregate: Users_Aggregate;
  /** fetch data from the table in a streaming manner: "auth.users" */
  users_stream: Array<Users>;
  /** fetch data from the table: "storage.virus" using primary key columns */
  virus?: Maybe<Virus>;
  /** fetch data from the table in a streaming manner: "storage.virus" */
  virus_stream: Array<Virus>;
  /** fetch data from the table: "storage.virus" */
  viruses: Array<Virus>;
  /** fetch aggregated fields from the table: "storage.virus" */
  virusesAggregate: Virus_Aggregate;
  /** fetch data from the table: "week_notes" */
  week_notes: Array<Week_Notes>;
  /** fetch aggregated fields from the table: "week_notes" */
  week_notes_aggregate: Week_Notes_Aggregate;
  /** fetch data from the table: "week_notes" using primary key columns */
  week_notes_by_pk?: Maybe<Week_Notes>;
  /** fetch data from the table in a streaming manner: "week_notes" */
  week_notes_stream: Array<Week_Notes>;
  /** An array relationship */
  week_objectives: Array<Week_Objectives>;
  /** An aggregate relationship */
  week_objectives_aggregate: Week_Objectives_Aggregate;
  /** fetch data from the table: "week_objectives" using primary key columns */
  week_objectives_by_pk?: Maybe<Week_Objectives>;
  /** fetch data from the table in a streaming manner: "week_objectives" */
  week_objectives_stream: Array<Week_Objectives>;
};


export type Subscription_RootActivitiesArgs = {
  distinct_on?: InputMaybe<Array<Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activities_Order_By>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};


export type Subscription_RootActivities_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activities_Order_By>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};


export type Subscription_RootActivities_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootActivities_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Activities_Stream_Cursor_Input>>;
  where?: InputMaybe<Activities_Bool_Exp>;
};


export type Subscription_RootActivity_GapArgs = {
  distinct_on?: InputMaybe<Array<Activity_Gap_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Gap_Order_By>>;
  where?: InputMaybe<Activity_Gap_Bool_Exp>;
};


export type Subscription_RootActivity_Gap_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Gap_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Gap_Order_By>>;
  where?: InputMaybe<Activity_Gap_Bool_Exp>;
};


export type Subscription_RootActivity_Gap_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Activity_Gap_Stream_Cursor_Input>>;
  where?: InputMaybe<Activity_Gap_Bool_Exp>;
};


export type Subscription_RootActivity_SamplesArgs = {
  distinct_on?: InputMaybe<Array<Activity_Samples_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Samples_Order_By>>;
  where?: InputMaybe<Activity_Samples_Bool_Exp>;
};


export type Subscription_RootActivity_Samples_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Samples_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Samples_Order_By>>;
  where?: InputMaybe<Activity_Samples_Bool_Exp>;
};


export type Subscription_RootActivity_Samples_By_PkArgs = {
  activity_id: Scalars['bigint']['input'];
  recorded_at: Scalars['timestamptz']['input'];
};


export type Subscription_RootActivity_Samples_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Activity_Samples_Stream_Cursor_Input>>;
  where?: InputMaybe<Activity_Samples_Bool_Exp>;
};


export type Subscription_RootActivity_StreamsArgs = {
  distinct_on?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Streams_Order_By>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


export type Subscription_RootActivity_Streams_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Activity_Streams_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Activity_Streams_Order_By>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


export type Subscription_RootActivity_Streams_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootActivity_Streams_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Activity_Streams_Stream_Cursor_Input>>;
  where?: InputMaybe<Activity_Streams_Bool_Exp>;
};


export type Subscription_RootAuthOauth2AuthRequestArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthOauth2AuthRequestsArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


export type Subscription_RootAuthOauth2AuthRequestsAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


export type Subscription_RootAuthOauth2AuthRequests_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthOauth2AuthRequests_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


export type Subscription_RootAuthOauth2AuthorizationCodeArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthOauth2AuthorizationCodesArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


export type Subscription_RootAuthOauth2AuthorizationCodesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthorizationCodes_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


export type Subscription_RootAuthOauth2AuthorizationCodes_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthOauth2AuthorizationCodes_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthOauth2AuthorizationCodes_Bool_Exp>;
};


export type Subscription_RootAuthOauth2ClientArgs = {
  clientId: Scalars['String']['input'];
};


export type Subscription_RootAuthOauth2ClientsArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2Clients_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2Clients_Order_By>>;
  where?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
};


export type Subscription_RootAuthOauth2ClientsAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2Clients_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2Clients_Order_By>>;
  where?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
};


export type Subscription_RootAuthOauth2Clients_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthOauth2Clients_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthOauth2Clients_Bool_Exp>;
};


export type Subscription_RootAuthOauth2RefreshTokenArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthOauth2RefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


export type Subscription_RootAuthOauth2RefreshTokensAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


export type Subscription_RootAuthOauth2RefreshTokens_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthOauth2RefreshTokens_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


export type Subscription_RootAuthProviderArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootAuthProviderRequestArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthProviderRequestsArgs = {
  distinct_on?: InputMaybe<Array<AuthProviderRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviderRequests_Order_By>>;
  where?: InputMaybe<AuthProviderRequests_Bool_Exp>;
};


export type Subscription_RootAuthProviderRequestsAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthProviderRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviderRequests_Order_By>>;
  where?: InputMaybe<AuthProviderRequests_Bool_Exp>;
};


export type Subscription_RootAuthProviderRequests_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthProviderRequests_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthProviderRequests_Bool_Exp>;
};


export type Subscription_RootAuthProvidersArgs = {
  distinct_on?: InputMaybe<Array<AuthProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviders_Order_By>>;
  where?: InputMaybe<AuthProviders_Bool_Exp>;
};


export type Subscription_RootAuthProvidersAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthProviders_Order_By>>;
  where?: InputMaybe<AuthProviders_Bool_Exp>;
};


export type Subscription_RootAuthProviders_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthProviders_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthProviders_Bool_Exp>;
};


export type Subscription_RootAuthRefreshTokenArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthRefreshTokenTypeArgs = {
  value: Scalars['String']['input'];
};


export type Subscription_RootAuthRefreshTokenTypesArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokenTypes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokenTypes_Order_By>>;
  where?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
};


export type Subscription_RootAuthRefreshTokenTypesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokenTypes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokenTypes_Order_By>>;
  where?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
};


export type Subscription_RootAuthRefreshTokenTypes_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthRefreshTokenTypes_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthRefreshTokenTypes_Bool_Exp>;
};


export type Subscription_RootAuthRefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


export type Subscription_RootAuthRefreshTokensAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


export type Subscription_RootAuthRefreshTokens_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthRefreshTokens_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


export type Subscription_RootAuthRoleArgs = {
  role: Scalars['String']['input'];
};


export type Subscription_RootAuthRolesArgs = {
  distinct_on?: InputMaybe<Array<AuthRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRoles_Order_By>>;
  where?: InputMaybe<AuthRoles_Bool_Exp>;
};


export type Subscription_RootAuthRolesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRoles_Order_By>>;
  where?: InputMaybe<AuthRoles_Bool_Exp>;
};


export type Subscription_RootAuthRoles_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthRoles_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthRoles_Bool_Exp>;
};


export type Subscription_RootAuthUserProviderArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthUserProvidersArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


export type Subscription_RootAuthUserProvidersAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


export type Subscription_RootAuthUserProviders_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthUserProviders_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


export type Subscription_RootAuthUserRoleArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthUserRolesArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


export type Subscription_RootAuthUserRolesAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


export type Subscription_RootAuthUserRoles_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthUserRoles_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


export type Subscription_RootAuthUserSecurityKeyArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuthUserSecurityKeysArgs = {
  distinct_on?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserSecurityKeys_Order_By>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


export type Subscription_RootAuthUserSecurityKeysAggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserSecurityKeys_Order_By>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


export type Subscription_RootAuthUserSecurityKeys_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<AuthUserSecurityKeys_Stream_Cursor_Input>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


export type Subscription_RootAuth_Pkce_Authorization_CodesArgs = {
  distinct_on?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Order_By>>;
  where?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
};


export type Subscription_RootAuth_Pkce_Authorization_Codes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Pkce_Authorization_Codes_Order_By>>;
  where?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
};


export type Subscription_RootAuth_Pkce_Authorization_Codes_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAuth_Pkce_Authorization_Codes_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Auth_Pkce_Authorization_Codes_Stream_Cursor_Input>>;
  where?: InputMaybe<Auth_Pkce_Authorization_Codes_Bool_Exp>;
};


export type Subscription_RootBucketArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootBucketsArgs = {
  distinct_on?: InputMaybe<Array<Buckets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Buckets_Order_By>>;
  where?: InputMaybe<Buckets_Bool_Exp>;
};


export type Subscription_RootBucketsAggregateArgs = {
  distinct_on?: InputMaybe<Array<Buckets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Buckets_Order_By>>;
  where?: InputMaybe<Buckets_Bool_Exp>;
};


export type Subscription_RootBuckets_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Buckets_Stream_Cursor_Input>>;
  where?: InputMaybe<Buckets_Bool_Exp>;
};


export type Subscription_RootDaily_HrvArgs = {
  distinct_on?: InputMaybe<Array<Daily_Hrv_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Daily_Hrv_Order_By>>;
  where?: InputMaybe<Daily_Hrv_Bool_Exp>;
};


export type Subscription_RootDaily_Hrv_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Daily_Hrv_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Daily_Hrv_Order_By>>;
  where?: InputMaybe<Daily_Hrv_Bool_Exp>;
};


export type Subscription_RootDaily_Hrv_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootDaily_Hrv_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Daily_Hrv_Stream_Cursor_Input>>;
  where?: InputMaybe<Daily_Hrv_Bool_Exp>;
};


export type Subscription_RootDay_PlansArgs = {
  distinct_on?: InputMaybe<Array<Day_Plans_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Day_Plans_Order_By>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


export type Subscription_RootDay_Plans_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Day_Plans_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Day_Plans_Order_By>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


export type Subscription_RootDay_Plans_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootDay_Plans_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Day_Plans_Stream_Cursor_Input>>;
  where?: InputMaybe<Day_Plans_Bool_Exp>;
};


export type Subscription_RootExercisesArgs = {
  distinct_on?: InputMaybe<Array<Exercises_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Exercises_Order_By>>;
  where?: InputMaybe<Exercises_Bool_Exp>;
};


export type Subscription_RootExercises_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Exercises_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Exercises_Order_By>>;
  where?: InputMaybe<Exercises_Bool_Exp>;
};


export type Subscription_RootExercises_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootExercises_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Exercises_Stream_Cursor_Input>>;
  where?: InputMaybe<Exercises_Bool_Exp>;
};


export type Subscription_RootFileArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootFilesArgs = {
  distinct_on?: InputMaybe<Array<Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Files_Order_By>>;
  where?: InputMaybe<Files_Bool_Exp>;
};


export type Subscription_RootFilesAggregateArgs = {
  distinct_on?: InputMaybe<Array<Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Files_Order_By>>;
  where?: InputMaybe<Files_Bool_Exp>;
};


export type Subscription_RootFiles_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Files_Stream_Cursor_Input>>;
  where?: InputMaybe<Files_Bool_Exp>;
};


export type Subscription_RootFood_OptionsArgs = {
  distinct_on?: InputMaybe<Array<Food_Options_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Food_Options_Order_By>>;
  where?: InputMaybe<Food_Options_Bool_Exp>;
};


export type Subscription_RootFood_Options_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Food_Options_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Food_Options_Order_By>>;
  where?: InputMaybe<Food_Options_Bool_Exp>;
};


export type Subscription_RootFood_Options_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Food_Options_Stream_Cursor_Input>>;
  where?: InputMaybe<Food_Options_Bool_Exp>;
};


export type Subscription_RootGap_CurveArgs = {
  distinct_on?: InputMaybe<Array<Gap_Curve_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Curve_Order_By>>;
  where?: InputMaybe<Gap_Curve_Bool_Exp>;
};


export type Subscription_RootGap_Curve_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Gap_Curve_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Curve_Order_By>>;
  where?: InputMaybe<Gap_Curve_Bool_Exp>;
};


export type Subscription_RootGap_Curve_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Gap_Curve_Stream_Cursor_Input>>;
  where?: InputMaybe<Gap_Curve_Bool_Exp>;
};


export type Subscription_RootGap_TrendArgs = {
  distinct_on?: InputMaybe<Array<Gap_Trend_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Trend_Order_By>>;
  where?: InputMaybe<Gap_Trend_Bool_Exp>;
};


export type Subscription_RootGap_Trend_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Gap_Trend_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Gap_Trend_Order_By>>;
  where?: InputMaybe<Gap_Trend_Bool_Exp>;
};


export type Subscription_RootGap_Trend_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Gap_Trend_Stream_Cursor_Input>>;
  where?: InputMaybe<Gap_Trend_Bool_Exp>;
};


export type Subscription_RootJournal_EntriesArgs = {
  distinct_on?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Entries_Order_By>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};


export type Subscription_RootJournal_Entries_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Journal_Entries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Entries_Order_By>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};


export type Subscription_RootJournal_Entries_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootJournal_Entries_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Journal_Entries_Stream_Cursor_Input>>;
  where?: InputMaybe<Journal_Entries_Bool_Exp>;
};


export type Subscription_RootJournal_KindsArgs = {
  distinct_on?: InputMaybe<Array<Journal_Kinds_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Kinds_Order_By>>;
  where?: InputMaybe<Journal_Kinds_Bool_Exp>;
};


export type Subscription_RootJournal_Kinds_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Journal_Kinds_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Journal_Kinds_Order_By>>;
  where?: InputMaybe<Journal_Kinds_Bool_Exp>;
};


export type Subscription_RootJournal_Kinds_By_PkArgs = {
  value: Scalars['String']['input'];
};


export type Subscription_RootJournal_Kinds_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Journal_Kinds_Stream_Cursor_Input>>;
  where?: InputMaybe<Journal_Kinds_Bool_Exp>;
};


export type Subscription_RootRacesArgs = {
  distinct_on?: InputMaybe<Array<Races_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Races_Order_By>>;
  where?: InputMaybe<Races_Bool_Exp>;
};


export type Subscription_RootRaces_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Races_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Races_Order_By>>;
  where?: InputMaybe<Races_Bool_Exp>;
};


export type Subscription_RootRaces_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootRaces_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Races_Stream_Cursor_Input>>;
  where?: InputMaybe<Races_Bool_Exp>;
};


export type Subscription_RootSeasonsArgs = {
  distinct_on?: InputMaybe<Array<Seasons_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Seasons_Order_By>>;
  where?: InputMaybe<Seasons_Bool_Exp>;
};


export type Subscription_RootSeasons_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Seasons_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Seasons_Order_By>>;
  where?: InputMaybe<Seasons_Bool_Exp>;
};


export type Subscription_RootSeasons_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootSeasons_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Seasons_Stream_Cursor_Input>>;
  where?: InputMaybe<Seasons_Bool_Exp>;
};


export type Subscription_RootSegment_EffortsArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


export type Subscription_RootSegment_Efforts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Segment_Efforts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segment_Efforts_Order_By>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


export type Subscription_RootSegment_Efforts_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootSegment_Efforts_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Segment_Efforts_Stream_Cursor_Input>>;
  where?: InputMaybe<Segment_Efforts_Bool_Exp>;
};


export type Subscription_RootSegmentsArgs = {
  distinct_on?: InputMaybe<Array<Segments_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segments_Order_By>>;
  where?: InputMaybe<Segments_Bool_Exp>;
};


export type Subscription_RootSegments_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Segments_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Segments_Order_By>>;
  where?: InputMaybe<Segments_Bool_Exp>;
};


export type Subscription_RootSegments_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootSegments_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Segments_Stream_Cursor_Input>>;
  where?: InputMaybe<Segments_Bool_Exp>;
};


export type Subscription_RootShoesArgs = {
  distinct_on?: InputMaybe<Array<Shoes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shoes_Order_By>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


export type Subscription_RootShoes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Shoes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shoes_Order_By>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


export type Subscription_RootShoes_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootShoes_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Shoes_Stream_Cursor_Input>>;
  where?: InputMaybe<Shoes_Bool_Exp>;
};


export type Subscription_RootSleepArgs = {
  distinct_on?: InputMaybe<Array<Sleep_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sleep_Order_By>>;
  where?: InputMaybe<Sleep_Bool_Exp>;
};


export type Subscription_RootSleep_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Sleep_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sleep_Order_By>>;
  where?: InputMaybe<Sleep_Bool_Exp>;
};


export type Subscription_RootSleep_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootSleep_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Sleep_Stream_Cursor_Input>>;
  where?: InputMaybe<Sleep_Bool_Exp>;
};


export type Subscription_RootSportsArgs = {
  distinct_on?: InputMaybe<Array<Sports_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sports_Order_By>>;
  where?: InputMaybe<Sports_Bool_Exp>;
};


export type Subscription_RootSports_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Sports_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Sports_Order_By>>;
  where?: InputMaybe<Sports_Bool_Exp>;
};


export type Subscription_RootSports_By_PkArgs = {
  value: Scalars['String']['input'];
};


export type Subscription_RootSports_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Sports_Stream_Cursor_Input>>;
  where?: InputMaybe<Sports_Bool_Exp>;
};


export type Subscription_RootTraining_BlocksArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


export type Subscription_RootTraining_Blocks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


export type Subscription_RootTraining_Blocks_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootTraining_Blocks_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Training_Blocks_Stream_Cursor_Input>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


export type Subscription_RootTraining_PeriodsArgs = {
  distinct_on?: InputMaybe<Array<Training_Periods_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Periods_Order_By>>;
  where?: InputMaybe<Training_Periods_Bool_Exp>;
};


export type Subscription_RootTraining_Periods_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Periods_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Periods_Order_By>>;
  where?: InputMaybe<Training_Periods_Bool_Exp>;
};


export type Subscription_RootTraining_Periods_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootTraining_Periods_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Training_Periods_Stream_Cursor_Input>>;
  where?: InputMaybe<Training_Periods_Bool_Exp>;
};


export type Subscription_RootTraining_ReadinessArgs = {
  distinct_on?: InputMaybe<Array<Training_Readiness_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Readiness_Order_By>>;
  where?: InputMaybe<Training_Readiness_Bool_Exp>;
};


export type Subscription_RootTraining_Readiness_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Readiness_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Readiness_Order_By>>;
  where?: InputMaybe<Training_Readiness_Bool_Exp>;
};


export type Subscription_RootTraining_Readiness_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootTraining_Readiness_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Training_Readiness_Stream_Cursor_Input>>;
  where?: InputMaybe<Training_Readiness_Bool_Exp>;
};


export type Subscription_RootTraining_WeeksArgs = {
  distinct_on?: InputMaybe<Array<Training_Weeks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Weeks_Order_By>>;
  where?: InputMaybe<Training_Weeks_Bool_Exp>;
};


export type Subscription_RootTraining_Weeks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Weeks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Weeks_Order_By>>;
  where?: InputMaybe<Training_Weeks_Bool_Exp>;
};


export type Subscription_RootTraining_Weeks_By_PkArgs = {
  start_week: Scalars['date']['input'];
};


export type Subscription_RootTraining_Weeks_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Training_Weeks_Stream_Cursor_Input>>;
  where?: InputMaybe<Training_Weeks_Bool_Exp>;
};


export type Subscription_RootUserArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootUsersArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Subscription_RootUsersAggregateArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Subscription_RootUsers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Users_Stream_Cursor_Input>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Subscription_RootVirusArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootVirus_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Virus_Stream_Cursor_Input>>;
  where?: InputMaybe<Virus_Bool_Exp>;
};


export type Subscription_RootVirusesArgs = {
  distinct_on?: InputMaybe<Array<Virus_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Virus_Order_By>>;
  where?: InputMaybe<Virus_Bool_Exp>;
};


export type Subscription_RootVirusesAggregateArgs = {
  distinct_on?: InputMaybe<Array<Virus_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Virus_Order_By>>;
  where?: InputMaybe<Virus_Bool_Exp>;
};


export type Subscription_RootWeek_NotesArgs = {
  distinct_on?: InputMaybe<Array<Week_Notes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Notes_Order_By>>;
  where?: InputMaybe<Week_Notes_Bool_Exp>;
};


export type Subscription_RootWeek_Notes_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Week_Notes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Notes_Order_By>>;
  where?: InputMaybe<Week_Notes_Bool_Exp>;
};


export type Subscription_RootWeek_Notes_By_PkArgs = {
  week: Scalars['String']['input'];
};


export type Subscription_RootWeek_Notes_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Week_Notes_Stream_Cursor_Input>>;
  where?: InputMaybe<Week_Notes_Bool_Exp>;
};


export type Subscription_RootWeek_ObjectivesArgs = {
  distinct_on?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Objectives_Order_By>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};


export type Subscription_RootWeek_Objectives_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Week_Objectives_Order_By>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};


export type Subscription_RootWeek_Objectives_By_PkArgs = {
  id: Scalars['bigint']['input'];
};


export type Subscription_RootWeek_Objectives_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Week_Objectives_Stream_Cursor_Input>>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type Timestamptz_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['timestamptz']['input']>;
  _gt?: InputMaybe<Scalars['timestamptz']['input']>;
  _gte?: InputMaybe<Scalars['timestamptz']['input']>;
  _in?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['timestamptz']['input']>;
  _lte?: InputMaybe<Scalars['timestamptz']['input']>;
  _neq?: InputMaybe<Scalars['timestamptz']['input']>;
  _nin?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
};

/** columns and relationships of "training_blocks" */
export type Training_Blocks = {
  __typename?: 'training_blocks';
  end_week: Scalars['date']['output'];
  id: Scalars['bigint']['output'];
  intention?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  /** An object relationship */
  period: Training_Periods;
  period_id: Scalars['bigint']['output'];
  /** An object relationship */
  season: Seasons;
  season_id: Scalars['bigint']['output'];
  start_week: Scalars['date']['output'];
};

/** aggregated selection of "training_blocks" */
export type Training_Blocks_Aggregate = {
  __typename?: 'training_blocks_aggregate';
  aggregate?: Maybe<Training_Blocks_Aggregate_Fields>;
  nodes: Array<Training_Blocks>;
};

export type Training_Blocks_Aggregate_Bool_Exp = {
  count?: InputMaybe<Training_Blocks_Aggregate_Bool_Exp_Count>;
};

export type Training_Blocks_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Training_Blocks_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "training_blocks" */
export type Training_Blocks_Aggregate_Fields = {
  __typename?: 'training_blocks_aggregate_fields';
  avg?: Maybe<Training_Blocks_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Training_Blocks_Max_Fields>;
  min?: Maybe<Training_Blocks_Min_Fields>;
  stddev?: Maybe<Training_Blocks_Stddev_Fields>;
  stddev_pop?: Maybe<Training_Blocks_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Training_Blocks_Stddev_Samp_Fields>;
  sum?: Maybe<Training_Blocks_Sum_Fields>;
  var_pop?: Maybe<Training_Blocks_Var_Pop_Fields>;
  var_samp?: Maybe<Training_Blocks_Var_Samp_Fields>;
  variance?: Maybe<Training_Blocks_Variance_Fields>;
};


/** aggregate fields of "training_blocks" */
export type Training_Blocks_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "training_blocks" */
export type Training_Blocks_Aggregate_Order_By = {
  avg?: InputMaybe<Training_Blocks_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Training_Blocks_Max_Order_By>;
  min?: InputMaybe<Training_Blocks_Min_Order_By>;
  stddev?: InputMaybe<Training_Blocks_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Training_Blocks_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Training_Blocks_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Training_Blocks_Sum_Order_By>;
  var_pop?: InputMaybe<Training_Blocks_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Training_Blocks_Var_Samp_Order_By>;
  variance?: InputMaybe<Training_Blocks_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "training_blocks" */
export type Training_Blocks_Arr_Rel_Insert_Input = {
  data: Array<Training_Blocks_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Training_Blocks_On_Conflict>;
};

/** aggregate avg on columns */
export type Training_Blocks_Avg_Fields = {
  __typename?: 'training_blocks_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "training_blocks" */
export type Training_Blocks_Avg_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "training_blocks". All fields are combined with a logical 'AND'. */
export type Training_Blocks_Bool_Exp = {
  _and?: InputMaybe<Array<Training_Blocks_Bool_Exp>>;
  _not?: InputMaybe<Training_Blocks_Bool_Exp>;
  _or?: InputMaybe<Array<Training_Blocks_Bool_Exp>>;
  end_week?: InputMaybe<Date_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  intention?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  period?: InputMaybe<Training_Periods_Bool_Exp>;
  period_id?: InputMaybe<Bigint_Comparison_Exp>;
  season?: InputMaybe<Seasons_Bool_Exp>;
  season_id?: InputMaybe<Bigint_Comparison_Exp>;
  start_week?: InputMaybe<Date_Comparison_Exp>;
};

/** unique or primary key constraints on table "training_blocks" */
export enum Training_Blocks_Constraint {
  /** unique or primary key constraint on columns "id" */
  TrainingBlocksPkey = 'training_blocks_pkey'
}

/** input type for incrementing numeric columns in table "training_blocks" */
export type Training_Blocks_Inc_Input = {
  period_id?: InputMaybe<Scalars['bigint']['input']>;
  season_id?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "training_blocks" */
export type Training_Blocks_Insert_Input = {
  end_week?: InputMaybe<Scalars['date']['input']>;
  intention?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  period?: InputMaybe<Training_Periods_Obj_Rel_Insert_Input>;
  period_id?: InputMaybe<Scalars['bigint']['input']>;
  season?: InputMaybe<Seasons_Obj_Rel_Insert_Input>;
  season_id?: InputMaybe<Scalars['bigint']['input']>;
  start_week?: InputMaybe<Scalars['date']['input']>;
};

/** aggregate max on columns */
export type Training_Blocks_Max_Fields = {
  __typename?: 'training_blocks_max_fields';
  end_week?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  intention?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  period_id?: Maybe<Scalars['bigint']['output']>;
  season_id?: Maybe<Scalars['bigint']['output']>;
  start_week?: Maybe<Scalars['date']['output']>;
};

/** order by max() on columns of table "training_blocks" */
export type Training_Blocks_Max_Order_By = {
  end_week?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  intention?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
  start_week?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Training_Blocks_Min_Fields = {
  __typename?: 'training_blocks_min_fields';
  end_week?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  intention?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  period_id?: Maybe<Scalars['bigint']['output']>;
  season_id?: Maybe<Scalars['bigint']['output']>;
  start_week?: Maybe<Scalars['date']['output']>;
};

/** order by min() on columns of table "training_blocks" */
export type Training_Blocks_Min_Order_By = {
  end_week?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  intention?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
  start_week?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "training_blocks" */
export type Training_Blocks_Mutation_Response = {
  __typename?: 'training_blocks_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Training_Blocks>;
};

/** on_conflict condition type for table "training_blocks" */
export type Training_Blocks_On_Conflict = {
  constraint: Training_Blocks_Constraint;
  update_columns?: Array<Training_Blocks_Update_Column>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};

/** Ordering options when selecting data from "training_blocks". */
export type Training_Blocks_Order_By = {
  end_week?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  intention?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  period?: InputMaybe<Training_Periods_Order_By>;
  period_id?: InputMaybe<Order_By>;
  season?: InputMaybe<Seasons_Order_By>;
  season_id?: InputMaybe<Order_By>;
  start_week?: InputMaybe<Order_By>;
};

/** primary key columns input for table: training_blocks */
export type Training_Blocks_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "training_blocks" */
export enum Training_Blocks_Select_Column {
  /** column name */
  EndWeek = 'end_week',
  /** column name */
  Id = 'id',
  /** column name */
  Intention = 'intention',
  /** column name */
  Name = 'name',
  /** column name */
  PeriodId = 'period_id',
  /** column name */
  SeasonId = 'season_id',
  /** column name */
  StartWeek = 'start_week'
}

/** input type for updating data in table "training_blocks" */
export type Training_Blocks_Set_Input = {
  end_week?: InputMaybe<Scalars['date']['input']>;
  intention?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  period_id?: InputMaybe<Scalars['bigint']['input']>;
  season_id?: InputMaybe<Scalars['bigint']['input']>;
  start_week?: InputMaybe<Scalars['date']['input']>;
};

/** aggregate stddev on columns */
export type Training_Blocks_Stddev_Fields = {
  __typename?: 'training_blocks_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "training_blocks" */
export type Training_Blocks_Stddev_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Training_Blocks_Stddev_Pop_Fields = {
  __typename?: 'training_blocks_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "training_blocks" */
export type Training_Blocks_Stddev_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Training_Blocks_Stddev_Samp_Fields = {
  __typename?: 'training_blocks_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "training_blocks" */
export type Training_Blocks_Stddev_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "training_blocks" */
export type Training_Blocks_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Training_Blocks_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Training_Blocks_Stream_Cursor_Value_Input = {
  end_week?: InputMaybe<Scalars['date']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  intention?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  period_id?: InputMaybe<Scalars['bigint']['input']>;
  season_id?: InputMaybe<Scalars['bigint']['input']>;
  start_week?: InputMaybe<Scalars['date']['input']>;
};

/** aggregate sum on columns */
export type Training_Blocks_Sum_Fields = {
  __typename?: 'training_blocks_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  period_id?: Maybe<Scalars['bigint']['output']>;
  season_id?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "training_blocks" */
export type Training_Blocks_Sum_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** update columns of table "training_blocks" */
export enum Training_Blocks_Update_Column {
  /** column name */
  EndWeek = 'end_week',
  /** column name */
  Intention = 'intention',
  /** column name */
  Name = 'name',
  /** column name */
  PeriodId = 'period_id',
  /** column name */
  SeasonId = 'season_id',
  /** column name */
  StartWeek = 'start_week'
}

export type Training_Blocks_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Training_Blocks_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Training_Blocks_Set_Input>;
  /** filter the rows which have to be updated */
  where: Training_Blocks_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Training_Blocks_Var_Pop_Fields = {
  __typename?: 'training_blocks_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "training_blocks" */
export type Training_Blocks_Var_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Training_Blocks_Var_Samp_Fields = {
  __typename?: 'training_blocks_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "training_blocks" */
export type Training_Blocks_Var_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Training_Blocks_Variance_Fields = {
  __typename?: 'training_blocks_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
  period_id?: Maybe<Scalars['Float']['output']>;
  season_id?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "training_blocks" */
export type Training_Blocks_Variance_Order_By = {
  id?: InputMaybe<Order_By>;
  period_id?: InputMaybe<Order_By>;
  season_id?: InputMaybe<Order_By>;
};

/** columns and relationships of "training_periods" */
export type Training_Periods = {
  __typename?: 'training_periods';
  id: Scalars['bigint']['output'];
  name: Scalars['String']['output'];
  /** An array relationship */
  training_blocks: Array<Training_Blocks>;
  /** An aggregate relationship */
  training_blocks_aggregate: Training_Blocks_Aggregate;
};


/** columns and relationships of "training_periods" */
export type Training_PeriodsTraining_BlocksArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};


/** columns and relationships of "training_periods" */
export type Training_PeriodsTraining_Blocks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Training_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Training_Blocks_Order_By>>;
  where?: InputMaybe<Training_Blocks_Bool_Exp>;
};

/** aggregated selection of "training_periods" */
export type Training_Periods_Aggregate = {
  __typename?: 'training_periods_aggregate';
  aggregate?: Maybe<Training_Periods_Aggregate_Fields>;
  nodes: Array<Training_Periods>;
};

/** aggregate fields of "training_periods" */
export type Training_Periods_Aggregate_Fields = {
  __typename?: 'training_periods_aggregate_fields';
  avg?: Maybe<Training_Periods_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Training_Periods_Max_Fields>;
  min?: Maybe<Training_Periods_Min_Fields>;
  stddev?: Maybe<Training_Periods_Stddev_Fields>;
  stddev_pop?: Maybe<Training_Periods_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Training_Periods_Stddev_Samp_Fields>;
  sum?: Maybe<Training_Periods_Sum_Fields>;
  var_pop?: Maybe<Training_Periods_Var_Pop_Fields>;
  var_samp?: Maybe<Training_Periods_Var_Samp_Fields>;
  variance?: Maybe<Training_Periods_Variance_Fields>;
};


/** aggregate fields of "training_periods" */
export type Training_Periods_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Training_Periods_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Training_Periods_Avg_Fields = {
  __typename?: 'training_periods_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "training_periods". All fields are combined with a logical 'AND'. */
export type Training_Periods_Bool_Exp = {
  _and?: InputMaybe<Array<Training_Periods_Bool_Exp>>;
  _not?: InputMaybe<Training_Periods_Bool_Exp>;
  _or?: InputMaybe<Array<Training_Periods_Bool_Exp>>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  training_blocks?: InputMaybe<Training_Blocks_Bool_Exp>;
  training_blocks_aggregate?: InputMaybe<Training_Blocks_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "training_periods" */
export enum Training_Periods_Constraint {
  /** unique or primary key constraint on columns "name" */
  BlockTypesNameKey = 'block_types_name_key',
  /** unique or primary key constraint on columns "id" */
  BlockTypesPkey = 'block_types_pkey'
}

/** input type for inserting data into table "training_periods" */
export type Training_Periods_Insert_Input = {
  name?: InputMaybe<Scalars['String']['input']>;
  training_blocks?: InputMaybe<Training_Blocks_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Training_Periods_Max_Fields = {
  __typename?: 'training_periods_max_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Training_Periods_Min_Fields = {
  __typename?: 'training_periods_min_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "training_periods" */
export type Training_Periods_Mutation_Response = {
  __typename?: 'training_periods_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Training_Periods>;
};

/** input type for inserting object relation for remote table "training_periods" */
export type Training_Periods_Obj_Rel_Insert_Input = {
  data: Training_Periods_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Training_Periods_On_Conflict>;
};

/** on_conflict condition type for table "training_periods" */
export type Training_Periods_On_Conflict = {
  constraint: Training_Periods_Constraint;
  update_columns?: Array<Training_Periods_Update_Column>;
  where?: InputMaybe<Training_Periods_Bool_Exp>;
};

/** Ordering options when selecting data from "training_periods". */
export type Training_Periods_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  training_blocks_aggregate?: InputMaybe<Training_Blocks_Aggregate_Order_By>;
};

/** primary key columns input for table: training_periods */
export type Training_Periods_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "training_periods" */
export enum Training_Periods_Select_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name'
}

/** input type for updating data in table "training_periods" */
export type Training_Periods_Set_Input = {
  name?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Training_Periods_Stddev_Fields = {
  __typename?: 'training_periods_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Training_Periods_Stddev_Pop_Fields = {
  __typename?: 'training_periods_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Training_Periods_Stddev_Samp_Fields = {
  __typename?: 'training_periods_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "training_periods" */
export type Training_Periods_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Training_Periods_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Training_Periods_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['bigint']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Training_Periods_Sum_Fields = {
  __typename?: 'training_periods_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
};

/** update columns of table "training_periods" */
export enum Training_Periods_Update_Column {
  /** column name */
  Name = 'name'
}

export type Training_Periods_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Training_Periods_Set_Input>;
  /** filter the rows which have to be updated */
  where: Training_Periods_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Training_Periods_Var_Pop_Fields = {
  __typename?: 'training_periods_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Training_Periods_Var_Samp_Fields = {
  __typename?: 'training_periods_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Training_Periods_Variance_Fields = {
  __typename?: 'training_periods_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "training_readiness" */
export type Training_Readiness = {
  __typename?: 'training_readiness';
  acute_load?: Maybe<Scalars['Int']['output']>;
  acwr_factor_feedback?: Maybe<Scalars['String']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Int']['output']>;
  calendar_date: Scalars['date']['output'];
  device_id?: Maybe<Scalars['bigint']['output']>;
  feedback_long?: Maybe<Scalars['String']['output']>;
  feedback_short?: Maybe<Scalars['String']['output']>;
  hrv_factor_feedback?: Maybe<Scalars['String']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Int']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Int']['output']>;
  id: Scalars['bigint']['output'];
  input_context?: Maybe<Scalars['String']['output']>;
  level?: Maybe<Scalars['String']['output']>;
  recovery_time?: Maybe<Scalars['Int']['output']>;
  recovery_time_change_phrase?: Maybe<Scalars['String']['output']>;
  recovery_time_factor_feedback?: Maybe<Scalars['String']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Int']['output']>;
  score?: Maybe<Scalars['Int']['output']>;
  sleep_history_factor_feedback?: Maybe<Scalars['String']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  sleep_score_factor_feedback?: Maybe<Scalars['String']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Int']['output']>;
  stress_history_factor_feedback?: Maybe<Scalars['String']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  timestamp: Scalars['timestamptz']['output'];
  valid_sleep?: Maybe<Scalars['Boolean']['output']>;
};

/** aggregated selection of "training_readiness" */
export type Training_Readiness_Aggregate = {
  __typename?: 'training_readiness_aggregate';
  aggregate?: Maybe<Training_Readiness_Aggregate_Fields>;
  nodes: Array<Training_Readiness>;
};

/** aggregate fields of "training_readiness" */
export type Training_Readiness_Aggregate_Fields = {
  __typename?: 'training_readiness_aggregate_fields';
  avg?: Maybe<Training_Readiness_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Training_Readiness_Max_Fields>;
  min?: Maybe<Training_Readiness_Min_Fields>;
  stddev?: Maybe<Training_Readiness_Stddev_Fields>;
  stddev_pop?: Maybe<Training_Readiness_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Training_Readiness_Stddev_Samp_Fields>;
  sum?: Maybe<Training_Readiness_Sum_Fields>;
  var_pop?: Maybe<Training_Readiness_Var_Pop_Fields>;
  var_samp?: Maybe<Training_Readiness_Var_Samp_Fields>;
  variance?: Maybe<Training_Readiness_Variance_Fields>;
};


/** aggregate fields of "training_readiness" */
export type Training_Readiness_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Training_Readiness_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Training_Readiness_Avg_Fields = {
  __typename?: 'training_readiness_avg_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "training_readiness". All fields are combined with a logical 'AND'. */
export type Training_Readiness_Bool_Exp = {
  _and?: InputMaybe<Array<Training_Readiness_Bool_Exp>>;
  _not?: InputMaybe<Training_Readiness_Bool_Exp>;
  _or?: InputMaybe<Array<Training_Readiness_Bool_Exp>>;
  acute_load?: InputMaybe<Int_Comparison_Exp>;
  acwr_factor_feedback?: InputMaybe<String_Comparison_Exp>;
  acwr_factor_percent?: InputMaybe<Int_Comparison_Exp>;
  calendar_date?: InputMaybe<Date_Comparison_Exp>;
  device_id?: InputMaybe<Bigint_Comparison_Exp>;
  feedback_long?: InputMaybe<String_Comparison_Exp>;
  feedback_short?: InputMaybe<String_Comparison_Exp>;
  hrv_factor_feedback?: InputMaybe<String_Comparison_Exp>;
  hrv_factor_percent?: InputMaybe<Int_Comparison_Exp>;
  hrv_weekly_average?: InputMaybe<Int_Comparison_Exp>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  input_context?: InputMaybe<String_Comparison_Exp>;
  level?: InputMaybe<String_Comparison_Exp>;
  recovery_time?: InputMaybe<Int_Comparison_Exp>;
  recovery_time_change_phrase?: InputMaybe<String_Comparison_Exp>;
  recovery_time_factor_feedback?: InputMaybe<String_Comparison_Exp>;
  recovery_time_factor_percent?: InputMaybe<Int_Comparison_Exp>;
  score?: InputMaybe<Int_Comparison_Exp>;
  sleep_history_factor_feedback?: InputMaybe<String_Comparison_Exp>;
  sleep_history_factor_percent?: InputMaybe<Int_Comparison_Exp>;
  sleep_score?: InputMaybe<Int_Comparison_Exp>;
  sleep_score_factor_feedback?: InputMaybe<String_Comparison_Exp>;
  sleep_score_factor_percent?: InputMaybe<Int_Comparison_Exp>;
  stress_history_factor_feedback?: InputMaybe<String_Comparison_Exp>;
  stress_history_factor_percent?: InputMaybe<Int_Comparison_Exp>;
  synced_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  timestamp?: InputMaybe<Timestamptz_Comparison_Exp>;
  valid_sleep?: InputMaybe<Boolean_Comparison_Exp>;
};

/** unique or primary key constraints on table "training_readiness" */
export enum Training_Readiness_Constraint {
  /** unique or primary key constraint on columns "timestamp", "calendar_date" */
  TrainingReadinessCalendarDateTimestampKey = 'training_readiness_calendar_date_timestamp_key',
  /** unique or primary key constraint on columns "id" */
  TrainingReadinessPkey = 'training_readiness_pkey'
}

/** input type for incrementing numeric columns in table "training_readiness" */
export type Training_Readiness_Inc_Input = {
  acute_load?: InputMaybe<Scalars['Int']['input']>;
  acwr_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  device_id?: InputMaybe<Scalars['bigint']['input']>;
  hrv_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  hrv_weekly_average?: InputMaybe<Scalars['Int']['input']>;
  recovery_time?: InputMaybe<Scalars['Int']['input']>;
  recovery_time_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  score?: InputMaybe<Scalars['Int']['input']>;
  sleep_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  sleep_score_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  stress_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "training_readiness" */
export type Training_Readiness_Insert_Input = {
  acute_load?: InputMaybe<Scalars['Int']['input']>;
  acwr_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  acwr_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  device_id?: InputMaybe<Scalars['bigint']['input']>;
  feedback_long?: InputMaybe<Scalars['String']['input']>;
  feedback_short?: InputMaybe<Scalars['String']['input']>;
  hrv_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  hrv_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  hrv_weekly_average?: InputMaybe<Scalars['Int']['input']>;
  input_context?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  recovery_time?: InputMaybe<Scalars['Int']['input']>;
  recovery_time_change_phrase?: InputMaybe<Scalars['String']['input']>;
  recovery_time_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  recovery_time_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  score?: InputMaybe<Scalars['Int']['input']>;
  sleep_history_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  sleep_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  sleep_score_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  sleep_score_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  stress_history_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  stress_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  timestamp?: InputMaybe<Scalars['timestamptz']['input']>;
  valid_sleep?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate max on columns */
export type Training_Readiness_Max_Fields = {
  __typename?: 'training_readiness_max_fields';
  acute_load?: Maybe<Scalars['Int']['output']>;
  acwr_factor_feedback?: Maybe<Scalars['String']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Int']['output']>;
  calendar_date?: Maybe<Scalars['date']['output']>;
  device_id?: Maybe<Scalars['bigint']['output']>;
  feedback_long?: Maybe<Scalars['String']['output']>;
  feedback_short?: Maybe<Scalars['String']['output']>;
  hrv_factor_feedback?: Maybe<Scalars['String']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Int']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  input_context?: Maybe<Scalars['String']['output']>;
  level?: Maybe<Scalars['String']['output']>;
  recovery_time?: Maybe<Scalars['Int']['output']>;
  recovery_time_change_phrase?: Maybe<Scalars['String']['output']>;
  recovery_time_factor_feedback?: Maybe<Scalars['String']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Int']['output']>;
  score?: Maybe<Scalars['Int']['output']>;
  sleep_history_factor_feedback?: Maybe<Scalars['String']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  sleep_score_factor_feedback?: Maybe<Scalars['String']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Int']['output']>;
  stress_history_factor_feedback?: Maybe<Scalars['String']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  timestamp?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Training_Readiness_Min_Fields = {
  __typename?: 'training_readiness_min_fields';
  acute_load?: Maybe<Scalars['Int']['output']>;
  acwr_factor_feedback?: Maybe<Scalars['String']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Int']['output']>;
  calendar_date?: Maybe<Scalars['date']['output']>;
  device_id?: Maybe<Scalars['bigint']['output']>;
  feedback_long?: Maybe<Scalars['String']['output']>;
  feedback_short?: Maybe<Scalars['String']['output']>;
  hrv_factor_feedback?: Maybe<Scalars['String']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Int']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  input_context?: Maybe<Scalars['String']['output']>;
  level?: Maybe<Scalars['String']['output']>;
  recovery_time?: Maybe<Scalars['Int']['output']>;
  recovery_time_change_phrase?: Maybe<Scalars['String']['output']>;
  recovery_time_factor_feedback?: Maybe<Scalars['String']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Int']['output']>;
  score?: Maybe<Scalars['Int']['output']>;
  sleep_history_factor_feedback?: Maybe<Scalars['String']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  sleep_score_factor_feedback?: Maybe<Scalars['String']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Int']['output']>;
  stress_history_factor_feedback?: Maybe<Scalars['String']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  synced_at?: Maybe<Scalars['timestamptz']['output']>;
  timestamp?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "training_readiness" */
export type Training_Readiness_Mutation_Response = {
  __typename?: 'training_readiness_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Training_Readiness>;
};

/** on_conflict condition type for table "training_readiness" */
export type Training_Readiness_On_Conflict = {
  constraint: Training_Readiness_Constraint;
  update_columns?: Array<Training_Readiness_Update_Column>;
  where?: InputMaybe<Training_Readiness_Bool_Exp>;
};

/** Ordering options when selecting data from "training_readiness". */
export type Training_Readiness_Order_By = {
  acute_load?: InputMaybe<Order_By>;
  acwr_factor_feedback?: InputMaybe<Order_By>;
  acwr_factor_percent?: InputMaybe<Order_By>;
  calendar_date?: InputMaybe<Order_By>;
  device_id?: InputMaybe<Order_By>;
  feedback_long?: InputMaybe<Order_By>;
  feedback_short?: InputMaybe<Order_By>;
  hrv_factor_feedback?: InputMaybe<Order_By>;
  hrv_factor_percent?: InputMaybe<Order_By>;
  hrv_weekly_average?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input_context?: InputMaybe<Order_By>;
  level?: InputMaybe<Order_By>;
  recovery_time?: InputMaybe<Order_By>;
  recovery_time_change_phrase?: InputMaybe<Order_By>;
  recovery_time_factor_feedback?: InputMaybe<Order_By>;
  recovery_time_factor_percent?: InputMaybe<Order_By>;
  score?: InputMaybe<Order_By>;
  sleep_history_factor_feedback?: InputMaybe<Order_By>;
  sleep_history_factor_percent?: InputMaybe<Order_By>;
  sleep_score?: InputMaybe<Order_By>;
  sleep_score_factor_feedback?: InputMaybe<Order_By>;
  sleep_score_factor_percent?: InputMaybe<Order_By>;
  stress_history_factor_feedback?: InputMaybe<Order_By>;
  stress_history_factor_percent?: InputMaybe<Order_By>;
  synced_at?: InputMaybe<Order_By>;
  timestamp?: InputMaybe<Order_By>;
  valid_sleep?: InputMaybe<Order_By>;
};

/** primary key columns input for table: training_readiness */
export type Training_Readiness_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "training_readiness" */
export enum Training_Readiness_Select_Column {
  /** column name */
  AcuteLoad = 'acute_load',
  /** column name */
  AcwrFactorFeedback = 'acwr_factor_feedback',
  /** column name */
  AcwrFactorPercent = 'acwr_factor_percent',
  /** column name */
  CalendarDate = 'calendar_date',
  /** column name */
  DeviceId = 'device_id',
  /** column name */
  FeedbackLong = 'feedback_long',
  /** column name */
  FeedbackShort = 'feedback_short',
  /** column name */
  HrvFactorFeedback = 'hrv_factor_feedback',
  /** column name */
  HrvFactorPercent = 'hrv_factor_percent',
  /** column name */
  HrvWeeklyAverage = 'hrv_weekly_average',
  /** column name */
  Id = 'id',
  /** column name */
  InputContext = 'input_context',
  /** column name */
  Level = 'level',
  /** column name */
  RecoveryTime = 'recovery_time',
  /** column name */
  RecoveryTimeChangePhrase = 'recovery_time_change_phrase',
  /** column name */
  RecoveryTimeFactorFeedback = 'recovery_time_factor_feedback',
  /** column name */
  RecoveryTimeFactorPercent = 'recovery_time_factor_percent',
  /** column name */
  Score = 'score',
  /** column name */
  SleepHistoryFactorFeedback = 'sleep_history_factor_feedback',
  /** column name */
  SleepHistoryFactorPercent = 'sleep_history_factor_percent',
  /** column name */
  SleepScore = 'sleep_score',
  /** column name */
  SleepScoreFactorFeedback = 'sleep_score_factor_feedback',
  /** column name */
  SleepScoreFactorPercent = 'sleep_score_factor_percent',
  /** column name */
  StressHistoryFactorFeedback = 'stress_history_factor_feedback',
  /** column name */
  StressHistoryFactorPercent = 'stress_history_factor_percent',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  Timestamp = 'timestamp',
  /** column name */
  ValidSleep = 'valid_sleep'
}

/** input type for updating data in table "training_readiness" */
export type Training_Readiness_Set_Input = {
  acute_load?: InputMaybe<Scalars['Int']['input']>;
  acwr_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  acwr_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  device_id?: InputMaybe<Scalars['bigint']['input']>;
  feedback_long?: InputMaybe<Scalars['String']['input']>;
  feedback_short?: InputMaybe<Scalars['String']['input']>;
  hrv_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  hrv_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  hrv_weekly_average?: InputMaybe<Scalars['Int']['input']>;
  input_context?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  recovery_time?: InputMaybe<Scalars['Int']['input']>;
  recovery_time_change_phrase?: InputMaybe<Scalars['String']['input']>;
  recovery_time_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  recovery_time_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  score?: InputMaybe<Scalars['Int']['input']>;
  sleep_history_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  sleep_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  sleep_score_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  sleep_score_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  stress_history_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  stress_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  timestamp?: InputMaybe<Scalars['timestamptz']['input']>;
  valid_sleep?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate stddev on columns */
export type Training_Readiness_Stddev_Fields = {
  __typename?: 'training_readiness_stddev_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Training_Readiness_Stddev_Pop_Fields = {
  __typename?: 'training_readiness_stddev_pop_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Training_Readiness_Stddev_Samp_Fields = {
  __typename?: 'training_readiness_stddev_samp_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "training_readiness" */
export type Training_Readiness_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Training_Readiness_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Training_Readiness_Stream_Cursor_Value_Input = {
  acute_load?: InputMaybe<Scalars['Int']['input']>;
  acwr_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  acwr_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  calendar_date?: InputMaybe<Scalars['date']['input']>;
  device_id?: InputMaybe<Scalars['bigint']['input']>;
  feedback_long?: InputMaybe<Scalars['String']['input']>;
  feedback_short?: InputMaybe<Scalars['String']['input']>;
  hrv_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  hrv_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  hrv_weekly_average?: InputMaybe<Scalars['Int']['input']>;
  id?: InputMaybe<Scalars['bigint']['input']>;
  input_context?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  recovery_time?: InputMaybe<Scalars['Int']['input']>;
  recovery_time_change_phrase?: InputMaybe<Scalars['String']['input']>;
  recovery_time_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  recovery_time_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  score?: InputMaybe<Scalars['Int']['input']>;
  sleep_history_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  sleep_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  sleep_score?: InputMaybe<Scalars['Int']['input']>;
  sleep_score_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  sleep_score_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  stress_history_factor_feedback?: InputMaybe<Scalars['String']['input']>;
  stress_history_factor_percent?: InputMaybe<Scalars['Int']['input']>;
  synced_at?: InputMaybe<Scalars['timestamptz']['input']>;
  timestamp?: InputMaybe<Scalars['timestamptz']['input']>;
  valid_sleep?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate sum on columns */
export type Training_Readiness_Sum_Fields = {
  __typename?: 'training_readiness_sum_fields';
  acute_load?: Maybe<Scalars['Int']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Int']['output']>;
  device_id?: Maybe<Scalars['bigint']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Int']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['bigint']['output']>;
  recovery_time?: Maybe<Scalars['Int']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Int']['output']>;
  score?: Maybe<Scalars['Int']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Int']['output']>;
  sleep_score?: Maybe<Scalars['Int']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Int']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "training_readiness" */
export enum Training_Readiness_Update_Column {
  /** column name */
  AcuteLoad = 'acute_load',
  /** column name */
  AcwrFactorFeedback = 'acwr_factor_feedback',
  /** column name */
  AcwrFactorPercent = 'acwr_factor_percent',
  /** column name */
  CalendarDate = 'calendar_date',
  /** column name */
  DeviceId = 'device_id',
  /** column name */
  FeedbackLong = 'feedback_long',
  /** column name */
  FeedbackShort = 'feedback_short',
  /** column name */
  HrvFactorFeedback = 'hrv_factor_feedback',
  /** column name */
  HrvFactorPercent = 'hrv_factor_percent',
  /** column name */
  HrvWeeklyAverage = 'hrv_weekly_average',
  /** column name */
  InputContext = 'input_context',
  /** column name */
  Level = 'level',
  /** column name */
  RecoveryTime = 'recovery_time',
  /** column name */
  RecoveryTimeChangePhrase = 'recovery_time_change_phrase',
  /** column name */
  RecoveryTimeFactorFeedback = 'recovery_time_factor_feedback',
  /** column name */
  RecoveryTimeFactorPercent = 'recovery_time_factor_percent',
  /** column name */
  Score = 'score',
  /** column name */
  SleepHistoryFactorFeedback = 'sleep_history_factor_feedback',
  /** column name */
  SleepHistoryFactorPercent = 'sleep_history_factor_percent',
  /** column name */
  SleepScore = 'sleep_score',
  /** column name */
  SleepScoreFactorFeedback = 'sleep_score_factor_feedback',
  /** column name */
  SleepScoreFactorPercent = 'sleep_score_factor_percent',
  /** column name */
  StressHistoryFactorFeedback = 'stress_history_factor_feedback',
  /** column name */
  StressHistoryFactorPercent = 'stress_history_factor_percent',
  /** column name */
  SyncedAt = 'synced_at',
  /** column name */
  Timestamp = 'timestamp',
  /** column name */
  ValidSleep = 'valid_sleep'
}

export type Training_Readiness_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Training_Readiness_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Training_Readiness_Set_Input>;
  /** filter the rows which have to be updated */
  where: Training_Readiness_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Training_Readiness_Var_Pop_Fields = {
  __typename?: 'training_readiness_var_pop_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Training_Readiness_Var_Samp_Fields = {
  __typename?: 'training_readiness_var_samp_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Training_Readiness_Variance_Fields = {
  __typename?: 'training_readiness_variance_fields';
  acute_load?: Maybe<Scalars['Float']['output']>;
  acwr_factor_percent?: Maybe<Scalars['Float']['output']>;
  device_id?: Maybe<Scalars['Float']['output']>;
  hrv_factor_percent?: Maybe<Scalars['Float']['output']>;
  hrv_weekly_average?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['Float']['output']>;
  recovery_time?: Maybe<Scalars['Float']['output']>;
  recovery_time_factor_percent?: Maybe<Scalars['Float']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  sleep_history_factor_percent?: Maybe<Scalars['Float']['output']>;
  sleep_score?: Maybe<Scalars['Float']['output']>;
  sleep_score_factor_percent?: Maybe<Scalars['Float']['output']>;
  stress_history_factor_percent?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "training_weeks" */
export type Training_Weeks = {
  __typename?: 'training_weeks';
  start_week: Scalars['date']['output'];
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type: Scalars['String']['output'];
};

/** aggregated selection of "training_weeks" */
export type Training_Weeks_Aggregate = {
  __typename?: 'training_weeks_aggregate';
  aggregate?: Maybe<Training_Weeks_Aggregate_Fields>;
  nodes: Array<Training_Weeks>;
};

/** aggregate fields of "training_weeks" */
export type Training_Weeks_Aggregate_Fields = {
  __typename?: 'training_weeks_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Training_Weeks_Max_Fields>;
  min?: Maybe<Training_Weeks_Min_Fields>;
};


/** aggregate fields of "training_weeks" */
export type Training_Weeks_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Training_Weeks_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "training_weeks". All fields are combined with a logical 'AND'. */
export type Training_Weeks_Bool_Exp = {
  _and?: InputMaybe<Array<Training_Weeks_Bool_Exp>>;
  _not?: InputMaybe<Training_Weeks_Bool_Exp>;
  _or?: InputMaybe<Array<Training_Weeks_Bool_Exp>>;
  start_week?: InputMaybe<Date_Comparison_Exp>;
  week_type?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "training_weeks" */
export enum Training_Weeks_Constraint {
  /** unique or primary key constraint on columns "start_week" */
  TrainingWeeksPkey = 'training_weeks_pkey'
}

/** input type for inserting data into table "training_weeks" */
export type Training_Weeks_Insert_Input = {
  start_week?: InputMaybe<Scalars['date']['input']>;
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Training_Weeks_Max_Fields = {
  __typename?: 'training_weeks_max_fields';
  start_week?: Maybe<Scalars['date']['output']>;
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Training_Weeks_Min_Fields = {
  __typename?: 'training_weeks_min_fields';
  start_week?: Maybe<Scalars['date']['output']>;
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "training_weeks" */
export type Training_Weeks_Mutation_Response = {
  __typename?: 'training_weeks_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Training_Weeks>;
};

/** on_conflict condition type for table "training_weeks" */
export type Training_Weeks_On_Conflict = {
  constraint: Training_Weeks_Constraint;
  update_columns?: Array<Training_Weeks_Update_Column>;
  where?: InputMaybe<Training_Weeks_Bool_Exp>;
};

/** Ordering options when selecting data from "training_weeks". */
export type Training_Weeks_Order_By = {
  start_week?: InputMaybe<Order_By>;
  week_type?: InputMaybe<Order_By>;
};

/** primary key columns input for table: training_weeks */
export type Training_Weeks_Pk_Columns_Input = {
  start_week: Scalars['date']['input'];
};

/** select columns of table "training_weeks" */
export enum Training_Weeks_Select_Column {
  /** column name */
  StartWeek = 'start_week',
  /** column name */
  WeekType = 'week_type'
}

/** input type for updating data in table "training_weeks" */
export type Training_Weeks_Set_Input = {
  start_week?: InputMaybe<Scalars['date']['input']>;
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "training_weeks" */
export type Training_Weeks_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Training_Weeks_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Training_Weeks_Stream_Cursor_Value_Input = {
  start_week?: InputMaybe<Scalars['date']['input']>;
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "training_weeks" */
export enum Training_Weeks_Update_Column {
  /** column name */
  StartWeek = 'start_week',
  /** column name */
  WeekType = 'week_type'
}

export type Training_Weeks_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Training_Weeks_Set_Input>;
  /** filter the rows which have to be updated */
  where: Training_Weeks_Bool_Exp;
};

/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type Users = {
  __typename?: 'users';
  activeMfaType?: Maybe<Scalars['String']['output']>;
  avatarUrl: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  currentChallenge?: Maybe<Scalars['String']['output']>;
  defaultRole: Scalars['String']['output'];
  /** An object relationship */
  defaultRoleByRole: AuthRoles;
  disabled: Scalars['Boolean']['output'];
  displayName: Scalars['String']['output'];
  email?: Maybe<Scalars['citext']['output']>;
  emailVerified: Scalars['Boolean']['output'];
  id: Scalars['uuid']['output'];
  isAnonymous: Scalars['Boolean']['output'];
  lastSeen?: Maybe<Scalars['timestamptz']['output']>;
  locale: Scalars['String']['output'];
  metadata?: Maybe<Scalars['jsonb']['output']>;
  newEmail?: Maybe<Scalars['citext']['output']>;
  new_phone_number?: Maybe<Scalars['String']['output']>;
  /** An array relationship */
  oauth2AuthRequests: Array<AuthOauth2AuthRequests>;
  /** An aggregate relationship */
  oauth2AuthRequests_aggregate: AuthOauth2AuthRequests_Aggregate;
  /** An array relationship */
  oauth2RefreshTokens: Array<AuthOauth2RefreshTokens>;
  /** An aggregate relationship */
  oauth2RefreshTokens_aggregate: AuthOauth2RefreshTokens_Aggregate;
  otpHash?: Maybe<Scalars['String']['output']>;
  otpHashExpiresAt: Scalars['timestamptz']['output'];
  otpMethodLastUsed?: Maybe<Scalars['String']['output']>;
  otp_attempts: Scalars['smallint']['output'];
  passwordHash?: Maybe<Scalars['String']['output']>;
  pending_sms_deanonymize_options?: Maybe<Scalars['jsonb']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  phoneNumberVerified: Scalars['Boolean']['output'];
  /** An array relationship */
  refreshTokens: Array<AuthRefreshTokens>;
  /** An aggregate relationship */
  refreshTokens_aggregate: AuthRefreshTokens_Aggregate;
  /** An array relationship */
  roles: Array<AuthUserRoles>;
  /** An aggregate relationship */
  roles_aggregate: AuthUserRoles_Aggregate;
  /** An array relationship */
  securityKeys: Array<AuthUserSecurityKeys>;
  /** An aggregate relationship */
  securityKeys_aggregate: AuthUserSecurityKeys_Aggregate;
  ticket?: Maybe<Scalars['String']['output']>;
  ticketExpiresAt: Scalars['timestamptz']['output'];
  totpSecret?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  /** An array relationship */
  userProviders: Array<AuthUserProviders>;
  /** An aggregate relationship */
  userProviders_aggregate: AuthUserProviders_Aggregate;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersOauth2AuthRequestsArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersOauth2AuthRequests_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2AuthRequests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2AuthRequests_Order_By>>;
  where?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersOauth2RefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersOauth2RefreshTokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthOauth2RefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthOauth2RefreshTokens_Order_By>>;
  where?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersPending_Sms_Deanonymize_OptionsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersRefreshTokensArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersRefreshTokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthRefreshTokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthRefreshTokens_Order_By>>;
  where?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersRolesArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersRoles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserRoles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserRoles_Order_By>>;
  where?: InputMaybe<AuthUserRoles_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersSecurityKeysArgs = {
  distinct_on?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserSecurityKeys_Order_By>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersSecurityKeys_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserSecurityKeys_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserSecurityKeys_Order_By>>;
  where?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersUserProvidersArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};


/** User account information. Don't modify its structure as Hasura Auth relies on it to function properly. */
export type UsersUserProviders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<AuthUserProviders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<AuthUserProviders_Order_By>>;
  where?: InputMaybe<AuthUserProviders_Bool_Exp>;
};

/** aggregated selection of "auth.users" */
export type Users_Aggregate = {
  __typename?: 'users_aggregate';
  aggregate?: Maybe<Users_Aggregate_Fields>;
  nodes: Array<Users>;
};

export type Users_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Users_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Users_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Users_Aggregate_Bool_Exp_Count>;
};

export type Users_Aggregate_Bool_Exp_Bool_And = {
  arguments: Users_Select_Column_Users_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Users_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Users_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Users_Select_Column_Users_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Users_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Users_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Users_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Users_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "auth.users" */
export type Users_Aggregate_Fields = {
  __typename?: 'users_aggregate_fields';
  avg?: Maybe<Users_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Users_Max_Fields>;
  min?: Maybe<Users_Min_Fields>;
  stddev?: Maybe<Users_Stddev_Fields>;
  stddev_pop?: Maybe<Users_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Users_Stddev_Samp_Fields>;
  sum?: Maybe<Users_Sum_Fields>;
  var_pop?: Maybe<Users_Var_Pop_Fields>;
  var_samp?: Maybe<Users_Var_Samp_Fields>;
  variance?: Maybe<Users_Variance_Fields>;
};


/** aggregate fields of "auth.users" */
export type Users_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Users_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "auth.users" */
export type Users_Aggregate_Order_By = {
  avg?: InputMaybe<Users_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Users_Max_Order_By>;
  min?: InputMaybe<Users_Min_Order_By>;
  stddev?: InputMaybe<Users_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Users_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Users_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Users_Sum_Order_By>;
  var_pop?: InputMaybe<Users_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Users_Var_Samp_Order_By>;
  variance?: InputMaybe<Users_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Users_Append_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "auth.users" */
export type Users_Arr_Rel_Insert_Input = {
  data: Array<Users_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Users_On_Conflict>;
};

/** aggregate avg on columns */
export type Users_Avg_Fields = {
  __typename?: 'users_avg_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "auth.users" */
export type Users_Avg_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "auth.users". All fields are combined with a logical 'AND'. */
export type Users_Bool_Exp = {
  _and?: InputMaybe<Array<Users_Bool_Exp>>;
  _not?: InputMaybe<Users_Bool_Exp>;
  _or?: InputMaybe<Array<Users_Bool_Exp>>;
  activeMfaType?: InputMaybe<String_Comparison_Exp>;
  avatarUrl?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  currentChallenge?: InputMaybe<String_Comparison_Exp>;
  defaultRole?: InputMaybe<String_Comparison_Exp>;
  defaultRoleByRole?: InputMaybe<AuthRoles_Bool_Exp>;
  disabled?: InputMaybe<Boolean_Comparison_Exp>;
  displayName?: InputMaybe<String_Comparison_Exp>;
  email?: InputMaybe<Citext_Comparison_Exp>;
  emailVerified?: InputMaybe<Boolean_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  isAnonymous?: InputMaybe<Boolean_Comparison_Exp>;
  lastSeen?: InputMaybe<Timestamptz_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  newEmail?: InputMaybe<Citext_Comparison_Exp>;
  new_phone_number?: InputMaybe<String_Comparison_Exp>;
  oauth2AuthRequests?: InputMaybe<AuthOauth2AuthRequests_Bool_Exp>;
  oauth2AuthRequests_aggregate?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Bool_Exp>;
  oauth2RefreshTokens?: InputMaybe<AuthOauth2RefreshTokens_Bool_Exp>;
  oauth2RefreshTokens_aggregate?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Bool_Exp>;
  otpHash?: InputMaybe<String_Comparison_Exp>;
  otpHashExpiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  otpMethodLastUsed?: InputMaybe<String_Comparison_Exp>;
  otp_attempts?: InputMaybe<Smallint_Comparison_Exp>;
  passwordHash?: InputMaybe<String_Comparison_Exp>;
  pending_sms_deanonymize_options?: InputMaybe<Jsonb_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  phoneNumberVerified?: InputMaybe<Boolean_Comparison_Exp>;
  refreshTokens?: InputMaybe<AuthRefreshTokens_Bool_Exp>;
  refreshTokens_aggregate?: InputMaybe<AuthRefreshTokens_Aggregate_Bool_Exp>;
  roles?: InputMaybe<AuthUserRoles_Bool_Exp>;
  roles_aggregate?: InputMaybe<AuthUserRoles_Aggregate_Bool_Exp>;
  securityKeys?: InputMaybe<AuthUserSecurityKeys_Bool_Exp>;
  securityKeys_aggregate?: InputMaybe<AuthUserSecurityKeys_Aggregate_Bool_Exp>;
  ticket?: InputMaybe<String_Comparison_Exp>;
  ticketExpiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  totpSecret?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userProviders?: InputMaybe<AuthUserProviders_Bool_Exp>;
  userProviders_aggregate?: InputMaybe<AuthUserProviders_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "auth.users" */
export enum Users_Constraint {
  /** unique or primary key constraint on columns "email" */
  UsersEmailKey = 'users_email_key',
  /** unique or primary key constraint on columns "phone_number" */
  UsersPhoneNumberKey = 'users_phone_number_key',
  /** unique or primary key constraint on columns "id" */
  UsersPkey = 'users_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Users_Delete_At_Path_Input = {
  metadata?: InputMaybe<Array<Scalars['String']['input']>>;
  pending_sms_deanonymize_options?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Users_Delete_Elem_Input = {
  metadata?: InputMaybe<Scalars['Int']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Users_Delete_Key_Input = {
  metadata?: InputMaybe<Scalars['String']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "auth.users" */
export type Users_Inc_Input = {
  otp_attempts?: InputMaybe<Scalars['smallint']['input']>;
};

/** input type for inserting data into table "auth.users" */
export type Users_Insert_Input = {
  activeMfaType?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  currentChallenge?: InputMaybe<Scalars['String']['input']>;
  defaultRole?: InputMaybe<Scalars['String']['input']>;
  defaultRoleByRole?: InputMaybe<AuthRoles_Obj_Rel_Insert_Input>;
  disabled?: InputMaybe<Scalars['Boolean']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['citext']['input']>;
  emailVerified?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  lastSeen?: InputMaybe<Scalars['timestamptz']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  newEmail?: InputMaybe<Scalars['citext']['input']>;
  new_phone_number?: InputMaybe<Scalars['String']['input']>;
  oauth2AuthRequests?: InputMaybe<AuthOauth2AuthRequests_Arr_Rel_Insert_Input>;
  oauth2RefreshTokens?: InputMaybe<AuthOauth2RefreshTokens_Arr_Rel_Insert_Input>;
  otpHash?: InputMaybe<Scalars['String']['input']>;
  otpHashExpiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  otpMethodLastUsed?: InputMaybe<Scalars['String']['input']>;
  otp_attempts?: InputMaybe<Scalars['smallint']['input']>;
  passwordHash?: InputMaybe<Scalars['String']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['jsonb']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  phoneNumberVerified?: InputMaybe<Scalars['Boolean']['input']>;
  refreshTokens?: InputMaybe<AuthRefreshTokens_Arr_Rel_Insert_Input>;
  roles?: InputMaybe<AuthUserRoles_Arr_Rel_Insert_Input>;
  securityKeys?: InputMaybe<AuthUserSecurityKeys_Arr_Rel_Insert_Input>;
  ticket?: InputMaybe<Scalars['String']['input']>;
  ticketExpiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  totpSecret?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userProviders?: InputMaybe<AuthUserProviders_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Users_Max_Fields = {
  __typename?: 'users_max_fields';
  activeMfaType?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  currentChallenge?: Maybe<Scalars['String']['output']>;
  defaultRole?: Maybe<Scalars['String']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['citext']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastSeen?: Maybe<Scalars['timestamptz']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  newEmail?: Maybe<Scalars['citext']['output']>;
  new_phone_number?: Maybe<Scalars['String']['output']>;
  otpHash?: Maybe<Scalars['String']['output']>;
  otpHashExpiresAt?: Maybe<Scalars['timestamptz']['output']>;
  otpMethodLastUsed?: Maybe<Scalars['String']['output']>;
  otp_attempts?: Maybe<Scalars['smallint']['output']>;
  passwordHash?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  ticket?: Maybe<Scalars['String']['output']>;
  ticketExpiresAt?: Maybe<Scalars['timestamptz']['output']>;
  totpSecret?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "auth.users" */
export type Users_Max_Order_By = {
  activeMfaType?: InputMaybe<Order_By>;
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  currentChallenge?: InputMaybe<Order_By>;
  defaultRole?: InputMaybe<Order_By>;
  displayName?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  lastSeen?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  newEmail?: InputMaybe<Order_By>;
  new_phone_number?: InputMaybe<Order_By>;
  otpHash?: InputMaybe<Order_By>;
  otpHashExpiresAt?: InputMaybe<Order_By>;
  otpMethodLastUsed?: InputMaybe<Order_By>;
  otp_attempts?: InputMaybe<Order_By>;
  passwordHash?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  ticket?: InputMaybe<Order_By>;
  ticketExpiresAt?: InputMaybe<Order_By>;
  totpSecret?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Users_Min_Fields = {
  __typename?: 'users_min_fields';
  activeMfaType?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  currentChallenge?: Maybe<Scalars['String']['output']>;
  defaultRole?: Maybe<Scalars['String']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['citext']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastSeen?: Maybe<Scalars['timestamptz']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  newEmail?: Maybe<Scalars['citext']['output']>;
  new_phone_number?: Maybe<Scalars['String']['output']>;
  otpHash?: Maybe<Scalars['String']['output']>;
  otpHashExpiresAt?: Maybe<Scalars['timestamptz']['output']>;
  otpMethodLastUsed?: Maybe<Scalars['String']['output']>;
  otp_attempts?: Maybe<Scalars['smallint']['output']>;
  passwordHash?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  ticket?: Maybe<Scalars['String']['output']>;
  ticketExpiresAt?: Maybe<Scalars['timestamptz']['output']>;
  totpSecret?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "auth.users" */
export type Users_Min_Order_By = {
  activeMfaType?: InputMaybe<Order_By>;
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  currentChallenge?: InputMaybe<Order_By>;
  defaultRole?: InputMaybe<Order_By>;
  displayName?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  lastSeen?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  newEmail?: InputMaybe<Order_By>;
  new_phone_number?: InputMaybe<Order_By>;
  otpHash?: InputMaybe<Order_By>;
  otpHashExpiresAt?: InputMaybe<Order_By>;
  otpMethodLastUsed?: InputMaybe<Order_By>;
  otp_attempts?: InputMaybe<Order_By>;
  passwordHash?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  ticket?: InputMaybe<Order_By>;
  ticketExpiresAt?: InputMaybe<Order_By>;
  totpSecret?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "auth.users" */
export type Users_Mutation_Response = {
  __typename?: 'users_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Users>;
};

/** input type for inserting object relation for remote table "auth.users" */
export type Users_Obj_Rel_Insert_Input = {
  data: Users_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Users_On_Conflict>;
};

/** on_conflict condition type for table "auth.users" */
export type Users_On_Conflict = {
  constraint: Users_Constraint;
  update_columns?: Array<Users_Update_Column>;
  where?: InputMaybe<Users_Bool_Exp>;
};

/** Ordering options when selecting data from "auth.users". */
export type Users_Order_By = {
  activeMfaType?: InputMaybe<Order_By>;
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  currentChallenge?: InputMaybe<Order_By>;
  defaultRole?: InputMaybe<Order_By>;
  defaultRoleByRole?: InputMaybe<AuthRoles_Order_By>;
  disabled?: InputMaybe<Order_By>;
  displayName?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  emailVerified?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  isAnonymous?: InputMaybe<Order_By>;
  lastSeen?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  newEmail?: InputMaybe<Order_By>;
  new_phone_number?: InputMaybe<Order_By>;
  oauth2AuthRequests_aggregate?: InputMaybe<AuthOauth2AuthRequests_Aggregate_Order_By>;
  oauth2RefreshTokens_aggregate?: InputMaybe<AuthOauth2RefreshTokens_Aggregate_Order_By>;
  otpHash?: InputMaybe<Order_By>;
  otpHashExpiresAt?: InputMaybe<Order_By>;
  otpMethodLastUsed?: InputMaybe<Order_By>;
  otp_attempts?: InputMaybe<Order_By>;
  passwordHash?: InputMaybe<Order_By>;
  pending_sms_deanonymize_options?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  phoneNumberVerified?: InputMaybe<Order_By>;
  refreshTokens_aggregate?: InputMaybe<AuthRefreshTokens_Aggregate_Order_By>;
  roles_aggregate?: InputMaybe<AuthUserRoles_Aggregate_Order_By>;
  securityKeys_aggregate?: InputMaybe<AuthUserSecurityKeys_Aggregate_Order_By>;
  ticket?: InputMaybe<Order_By>;
  ticketExpiresAt?: InputMaybe<Order_By>;
  totpSecret?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userProviders_aggregate?: InputMaybe<AuthUserProviders_Aggregate_Order_By>;
};

/** primary key columns input for table: auth.users */
export type Users_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Users_Prepend_Input = {
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "auth.users" */
export enum Users_Select_Column {
  /** column name */
  ActiveMfaType = 'activeMfaType',
  /** column name */
  AvatarUrl = 'avatarUrl',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CurrentChallenge = 'currentChallenge',
  /** column name */
  DefaultRole = 'defaultRole',
  /** column name */
  Disabled = 'disabled',
  /** column name */
  DisplayName = 'displayName',
  /** column name */
  Email = 'email',
  /** column name */
  EmailVerified = 'emailVerified',
  /** column name */
  Id = 'id',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  LastSeen = 'lastSeen',
  /** column name */
  Locale = 'locale',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  NewEmail = 'newEmail',
  /** column name */
  NewPhoneNumber = 'new_phone_number',
  /** column name */
  OtpHash = 'otpHash',
  /** column name */
  OtpHashExpiresAt = 'otpHashExpiresAt',
  /** column name */
  OtpMethodLastUsed = 'otpMethodLastUsed',
  /** column name */
  OtpAttempts = 'otp_attempts',
  /** column name */
  PasswordHash = 'passwordHash',
  /** column name */
  PendingSmsDeanonymizeOptions = 'pending_sms_deanonymize_options',
  /** column name */
  PhoneNumber = 'phoneNumber',
  /** column name */
  PhoneNumberVerified = 'phoneNumberVerified',
  /** column name */
  Ticket = 'ticket',
  /** column name */
  TicketExpiresAt = 'ticketExpiresAt',
  /** column name */
  TotpSecret = 'totpSecret',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** select "users_aggregate_bool_exp_bool_and_arguments_columns" columns of table "auth.users" */
export enum Users_Select_Column_Users_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  Disabled = 'disabled',
  /** column name */
  EmailVerified = 'emailVerified',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  PhoneNumberVerified = 'phoneNumberVerified'
}

/** select "users_aggregate_bool_exp_bool_or_arguments_columns" columns of table "auth.users" */
export enum Users_Select_Column_Users_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  Disabled = 'disabled',
  /** column name */
  EmailVerified = 'emailVerified',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  PhoneNumberVerified = 'phoneNumberVerified'
}

/** input type for updating data in table "auth.users" */
export type Users_Set_Input = {
  activeMfaType?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  currentChallenge?: InputMaybe<Scalars['String']['input']>;
  defaultRole?: InputMaybe<Scalars['String']['input']>;
  disabled?: InputMaybe<Scalars['Boolean']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['citext']['input']>;
  emailVerified?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  lastSeen?: InputMaybe<Scalars['timestamptz']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  newEmail?: InputMaybe<Scalars['citext']['input']>;
  new_phone_number?: InputMaybe<Scalars['String']['input']>;
  otpHash?: InputMaybe<Scalars['String']['input']>;
  otpHashExpiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  otpMethodLastUsed?: InputMaybe<Scalars['String']['input']>;
  otp_attempts?: InputMaybe<Scalars['smallint']['input']>;
  passwordHash?: InputMaybe<Scalars['String']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['jsonb']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  phoneNumberVerified?: InputMaybe<Scalars['Boolean']['input']>;
  ticket?: InputMaybe<Scalars['String']['input']>;
  ticketExpiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  totpSecret?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Users_Stddev_Fields = {
  __typename?: 'users_stddev_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "auth.users" */
export type Users_Stddev_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Users_Stddev_Pop_Fields = {
  __typename?: 'users_stddev_pop_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "auth.users" */
export type Users_Stddev_Pop_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Users_Stddev_Samp_Fields = {
  __typename?: 'users_stddev_samp_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "auth.users" */
export type Users_Stddev_Samp_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "users" */
export type Users_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Users_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Users_Stream_Cursor_Value_Input = {
  activeMfaType?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  currentChallenge?: InputMaybe<Scalars['String']['input']>;
  defaultRole?: InputMaybe<Scalars['String']['input']>;
  disabled?: InputMaybe<Scalars['Boolean']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['citext']['input']>;
  emailVerified?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  lastSeen?: InputMaybe<Scalars['timestamptz']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  newEmail?: InputMaybe<Scalars['citext']['input']>;
  new_phone_number?: InputMaybe<Scalars['String']['input']>;
  otpHash?: InputMaybe<Scalars['String']['input']>;
  otpHashExpiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  otpMethodLastUsed?: InputMaybe<Scalars['String']['input']>;
  otp_attempts?: InputMaybe<Scalars['smallint']['input']>;
  passwordHash?: InputMaybe<Scalars['String']['input']>;
  pending_sms_deanonymize_options?: InputMaybe<Scalars['jsonb']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  phoneNumberVerified?: InputMaybe<Scalars['Boolean']['input']>;
  ticket?: InputMaybe<Scalars['String']['input']>;
  ticketExpiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  totpSecret?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Users_Sum_Fields = {
  __typename?: 'users_sum_fields';
  otp_attempts?: Maybe<Scalars['smallint']['output']>;
};

/** order by sum() on columns of table "auth.users" */
export type Users_Sum_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** update columns of table "auth.users" */
export enum Users_Update_Column {
  /** column name */
  ActiveMfaType = 'activeMfaType',
  /** column name */
  AvatarUrl = 'avatarUrl',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CurrentChallenge = 'currentChallenge',
  /** column name */
  DefaultRole = 'defaultRole',
  /** column name */
  Disabled = 'disabled',
  /** column name */
  DisplayName = 'displayName',
  /** column name */
  Email = 'email',
  /** column name */
  EmailVerified = 'emailVerified',
  /** column name */
  Id = 'id',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  LastSeen = 'lastSeen',
  /** column name */
  Locale = 'locale',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  NewEmail = 'newEmail',
  /** column name */
  NewPhoneNumber = 'new_phone_number',
  /** column name */
  OtpHash = 'otpHash',
  /** column name */
  OtpHashExpiresAt = 'otpHashExpiresAt',
  /** column name */
  OtpMethodLastUsed = 'otpMethodLastUsed',
  /** column name */
  OtpAttempts = 'otp_attempts',
  /** column name */
  PasswordHash = 'passwordHash',
  /** column name */
  PendingSmsDeanonymizeOptions = 'pending_sms_deanonymize_options',
  /** column name */
  PhoneNumber = 'phoneNumber',
  /** column name */
  PhoneNumberVerified = 'phoneNumberVerified',
  /** column name */
  Ticket = 'ticket',
  /** column name */
  TicketExpiresAt = 'ticketExpiresAt',
  /** column name */
  TotpSecret = 'totpSecret',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Users_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Users_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Users_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Users_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Users_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Users_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Users_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Users_Set_Input>;
  /** filter the rows which have to be updated */
  where: Users_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Users_Var_Pop_Fields = {
  __typename?: 'users_var_pop_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "auth.users" */
export type Users_Var_Pop_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Users_Var_Samp_Fields = {
  __typename?: 'users_var_samp_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "auth.users" */
export type Users_Var_Samp_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Users_Variance_Fields = {
  __typename?: 'users_variance_fields';
  otp_attempts?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "auth.users" */
export type Users_Variance_Order_By = {
  otp_attempts?: InputMaybe<Order_By>;
};

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type Uuid_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['uuid']['input']>;
  _gt?: InputMaybe<Scalars['uuid']['input']>;
  _gte?: InputMaybe<Scalars['uuid']['input']>;
  _in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['uuid']['input']>;
  _lte?: InputMaybe<Scalars['uuid']['input']>;
  _neq?: InputMaybe<Scalars['uuid']['input']>;
  _nin?: InputMaybe<Array<Scalars['uuid']['input']>>;
};

/** columns and relationships of "storage.virus" */
export type Virus = {
  __typename?: 'virus';
  createdAt: Scalars['timestamptz']['output'];
  /** An object relationship */
  file: Files;
  fileId: Scalars['uuid']['output'];
  filename: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userSession: Scalars['jsonb']['output'];
  virus: Scalars['String']['output'];
};


/** columns and relationships of "storage.virus" */
export type VirusUserSessionArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "storage.virus" */
export type Virus_Aggregate = {
  __typename?: 'virus_aggregate';
  aggregate?: Maybe<Virus_Aggregate_Fields>;
  nodes: Array<Virus>;
};

/** aggregate fields of "storage.virus" */
export type Virus_Aggregate_Fields = {
  __typename?: 'virus_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Virus_Max_Fields>;
  min?: Maybe<Virus_Min_Fields>;
};


/** aggregate fields of "storage.virus" */
export type Virus_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Virus_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Virus_Append_Input = {
  userSession?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "storage.virus". All fields are combined with a logical 'AND'. */
export type Virus_Bool_Exp = {
  _and?: InputMaybe<Array<Virus_Bool_Exp>>;
  _not?: InputMaybe<Virus_Bool_Exp>;
  _or?: InputMaybe<Array<Virus_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  file?: InputMaybe<Files_Bool_Exp>;
  fileId?: InputMaybe<Uuid_Comparison_Exp>;
  filename?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userSession?: InputMaybe<Jsonb_Comparison_Exp>;
  virus?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "storage.virus" */
export enum Virus_Constraint {
  /** unique or primary key constraint on columns "id" */
  VirusPkey = 'virus_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Virus_Delete_At_Path_Input = {
  userSession?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Virus_Delete_Elem_Input = {
  userSession?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Virus_Delete_Key_Input = {
  userSession?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "storage.virus" */
export type Virus_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  file?: InputMaybe<Files_Obj_Rel_Insert_Input>;
  fileId?: InputMaybe<Scalars['uuid']['input']>;
  filename?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userSession?: InputMaybe<Scalars['jsonb']['input']>;
  virus?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Virus_Max_Fields = {
  __typename?: 'virus_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  fileId?: Maybe<Scalars['uuid']['output']>;
  filename?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  virus?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Virus_Min_Fields = {
  __typename?: 'virus_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  fileId?: Maybe<Scalars['uuid']['output']>;
  filename?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  virus?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "storage.virus" */
export type Virus_Mutation_Response = {
  __typename?: 'virus_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Virus>;
};

/** on_conflict condition type for table "storage.virus" */
export type Virus_On_Conflict = {
  constraint: Virus_Constraint;
  update_columns?: Array<Virus_Update_Column>;
  where?: InputMaybe<Virus_Bool_Exp>;
};

/** Ordering options when selecting data from "storage.virus". */
export type Virus_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  file?: InputMaybe<Files_Order_By>;
  fileId?: InputMaybe<Order_By>;
  filename?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userSession?: InputMaybe<Order_By>;
  virus?: InputMaybe<Order_By>;
};

/** primary key columns input for table: storage.virus */
export type Virus_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Virus_Prepend_Input = {
  userSession?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "storage.virus" */
export enum Virus_Select_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  FileId = 'fileId',
  /** column name */
  Filename = 'filename',
  /** column name */
  Id = 'id',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserSession = 'userSession',
  /** column name */
  Virus = 'virus'
}

/** input type for updating data in table "storage.virus" */
export type Virus_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  fileId?: InputMaybe<Scalars['uuid']['input']>;
  filename?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userSession?: InputMaybe<Scalars['jsonb']['input']>;
  virus?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "virus" */
export type Virus_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Virus_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Virus_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  fileId?: InputMaybe<Scalars['uuid']['input']>;
  filename?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userSession?: InputMaybe<Scalars['jsonb']['input']>;
  virus?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "storage.virus" */
export enum Virus_Update_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  FileId = 'fileId',
  /** column name */
  Filename = 'filename',
  /** column name */
  Id = 'id',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserSession = 'userSession',
  /** column name */
  Virus = 'virus'
}

export type Virus_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Virus_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Virus_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Virus_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Virus_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Virus_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Virus_Set_Input>;
  /** filter the rows which have to be updated */
  where: Virus_Bool_Exp;
};

/** columns and relationships of "week_notes" */
export type Week_Notes = {
  __typename?: 'week_notes';
  note: Scalars['String']['output'];
  week: Scalars['String']['output'];
};

/** aggregated selection of "week_notes" */
export type Week_Notes_Aggregate = {
  __typename?: 'week_notes_aggregate';
  aggregate?: Maybe<Week_Notes_Aggregate_Fields>;
  nodes: Array<Week_Notes>;
};

/** aggregate fields of "week_notes" */
export type Week_Notes_Aggregate_Fields = {
  __typename?: 'week_notes_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Week_Notes_Max_Fields>;
  min?: Maybe<Week_Notes_Min_Fields>;
};


/** aggregate fields of "week_notes" */
export type Week_Notes_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Week_Notes_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "week_notes". All fields are combined with a logical 'AND'. */
export type Week_Notes_Bool_Exp = {
  _and?: InputMaybe<Array<Week_Notes_Bool_Exp>>;
  _not?: InputMaybe<Week_Notes_Bool_Exp>;
  _or?: InputMaybe<Array<Week_Notes_Bool_Exp>>;
  note?: InputMaybe<String_Comparison_Exp>;
  week?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "week_notes" */
export enum Week_Notes_Constraint {
  /** unique or primary key constraint on columns "week" */
  WeekNotesPkey = 'week_notes_pkey'
}

/** input type for inserting data into table "week_notes" */
export type Week_Notes_Insert_Input = {
  note?: InputMaybe<Scalars['String']['input']>;
  week?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Week_Notes_Max_Fields = {
  __typename?: 'week_notes_max_fields';
  note?: Maybe<Scalars['String']['output']>;
  week?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Week_Notes_Min_Fields = {
  __typename?: 'week_notes_min_fields';
  note?: Maybe<Scalars['String']['output']>;
  week?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "week_notes" */
export type Week_Notes_Mutation_Response = {
  __typename?: 'week_notes_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Week_Notes>;
};

/** on_conflict condition type for table "week_notes" */
export type Week_Notes_On_Conflict = {
  constraint: Week_Notes_Constraint;
  update_columns?: Array<Week_Notes_Update_Column>;
  where?: InputMaybe<Week_Notes_Bool_Exp>;
};

/** Ordering options when selecting data from "week_notes". */
export type Week_Notes_Order_By = {
  note?: InputMaybe<Order_By>;
  week?: InputMaybe<Order_By>;
};

/** primary key columns input for table: week_notes */
export type Week_Notes_Pk_Columns_Input = {
  week: Scalars['String']['input'];
};

/** select columns of table "week_notes" */
export enum Week_Notes_Select_Column {
  /** column name */
  Note = 'note',
  /** column name */
  Week = 'week'
}

/** input type for updating data in table "week_notes" */
export type Week_Notes_Set_Input = {
  note?: InputMaybe<Scalars['String']['input']>;
  week?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "week_notes" */
export type Week_Notes_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Week_Notes_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Week_Notes_Stream_Cursor_Value_Input = {
  note?: InputMaybe<Scalars['String']['input']>;
  week?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "week_notes" */
export enum Week_Notes_Update_Column {
  /** column name */
  Note = 'note',
  /** column name */
  Week = 'week'
}

export type Week_Notes_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Week_Notes_Set_Input>;
  /** filter the rows which have to be updated */
  where: Week_Notes_Bool_Exp;
};

/** columns and relationships of "week_objectives" */
export type Week_Objectives = {
  __typename?: 'week_objectives';
  id: Scalars['bigint']['output'];
  metric: Scalars['String']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  planner_managed?: Maybe<Scalars['Boolean']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  sportBySport?: Maybe<Sports>;
  target: Scalars['numeric']['output'];
  week: Scalars['String']['output'];
};

/** aggregated selection of "week_objectives" */
export type Week_Objectives_Aggregate = {
  __typename?: 'week_objectives_aggregate';
  aggregate?: Maybe<Week_Objectives_Aggregate_Fields>;
  nodes: Array<Week_Objectives>;
};

export type Week_Objectives_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Week_Objectives_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Week_Objectives_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Week_Objectives_Aggregate_Bool_Exp_Count>;
};

export type Week_Objectives_Aggregate_Bool_Exp_Bool_And = {
  arguments: Week_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Week_Objectives_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Week_Objectives_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Week_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Week_Objectives_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Week_Objectives_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Week_Objectives_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "week_objectives" */
export type Week_Objectives_Aggregate_Fields = {
  __typename?: 'week_objectives_aggregate_fields';
  avg?: Maybe<Week_Objectives_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Week_Objectives_Max_Fields>;
  min?: Maybe<Week_Objectives_Min_Fields>;
  stddev?: Maybe<Week_Objectives_Stddev_Fields>;
  stddev_pop?: Maybe<Week_Objectives_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Week_Objectives_Stddev_Samp_Fields>;
  sum?: Maybe<Week_Objectives_Sum_Fields>;
  var_pop?: Maybe<Week_Objectives_Var_Pop_Fields>;
  var_samp?: Maybe<Week_Objectives_Var_Samp_Fields>;
  variance?: Maybe<Week_Objectives_Variance_Fields>;
};


/** aggregate fields of "week_objectives" */
export type Week_Objectives_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Week_Objectives_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "week_objectives" */
export type Week_Objectives_Aggregate_Order_By = {
  avg?: InputMaybe<Week_Objectives_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Week_Objectives_Max_Order_By>;
  min?: InputMaybe<Week_Objectives_Min_Order_By>;
  stddev?: InputMaybe<Week_Objectives_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Week_Objectives_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Week_Objectives_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Week_Objectives_Sum_Order_By>;
  var_pop?: InputMaybe<Week_Objectives_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Week_Objectives_Var_Samp_Order_By>;
  variance?: InputMaybe<Week_Objectives_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "week_objectives" */
export type Week_Objectives_Arr_Rel_Insert_Input = {
  data: Array<Week_Objectives_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Week_Objectives_On_Conflict>;
};

/** aggregate avg on columns */
export type Week_Objectives_Avg_Fields = {
  __typename?: 'week_objectives_avg_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "week_objectives" */
export type Week_Objectives_Avg_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "week_objectives". All fields are combined with a logical 'AND'. */
export type Week_Objectives_Bool_Exp = {
  _and?: InputMaybe<Array<Week_Objectives_Bool_Exp>>;
  _not?: InputMaybe<Week_Objectives_Bool_Exp>;
  _or?: InputMaybe<Array<Week_Objectives_Bool_Exp>>;
  id?: InputMaybe<Bigint_Comparison_Exp>;
  metric?: InputMaybe<String_Comparison_Exp>;
  notes?: InputMaybe<String_Comparison_Exp>;
  planner_managed?: InputMaybe<Boolean_Comparison_Exp>;
  sport?: InputMaybe<String_Comparison_Exp>;
  sportBySport?: InputMaybe<Sports_Bool_Exp>;
  target?: InputMaybe<Numeric_Comparison_Exp>;
  week?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "week_objectives" */
export enum Week_Objectives_Constraint {
  /** unique or primary key constraint on columns "id" */
  WeekObjectivesPkey = 'week_objectives_pkey',
  /** unique or primary key constraint on columns "sport", "week", "planner_managed", "metric" */
  WeekObjectivesPlannerKey = 'week_objectives_planner_key'
}

/** input type for incrementing numeric columns in table "week_objectives" */
export type Week_Objectives_Inc_Input = {
  target?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "week_objectives" */
export type Week_Objectives_Insert_Input = {
  metric?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  planner_managed?: InputMaybe<Scalars['Boolean']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
  sportBySport?: InputMaybe<Sports_Obj_Rel_Insert_Input>;
  target?: InputMaybe<Scalars['numeric']['input']>;
  week?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Week_Objectives_Max_Fields = {
  __typename?: 'week_objectives_max_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  metric?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
  target?: Maybe<Scalars['numeric']['output']>;
  week?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "week_objectives" */
export type Week_Objectives_Max_Order_By = {
  id?: InputMaybe<Order_By>;
  metric?: InputMaybe<Order_By>;
  notes?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
  week?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Week_Objectives_Min_Fields = {
  __typename?: 'week_objectives_min_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  metric?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
  target?: Maybe<Scalars['numeric']['output']>;
  week?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "week_objectives" */
export type Week_Objectives_Min_Order_By = {
  id?: InputMaybe<Order_By>;
  metric?: InputMaybe<Order_By>;
  notes?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
  week?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "week_objectives" */
export type Week_Objectives_Mutation_Response = {
  __typename?: 'week_objectives_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Week_Objectives>;
};

/** on_conflict condition type for table "week_objectives" */
export type Week_Objectives_On_Conflict = {
  constraint: Week_Objectives_Constraint;
  update_columns?: Array<Week_Objectives_Update_Column>;
  where?: InputMaybe<Week_Objectives_Bool_Exp>;
};

/** Ordering options when selecting data from "week_objectives". */
export type Week_Objectives_Order_By = {
  id?: InputMaybe<Order_By>;
  metric?: InputMaybe<Order_By>;
  notes?: InputMaybe<Order_By>;
  planner_managed?: InputMaybe<Order_By>;
  sport?: InputMaybe<Order_By>;
  sportBySport?: InputMaybe<Sports_Order_By>;
  target?: InputMaybe<Order_By>;
  week?: InputMaybe<Order_By>;
};

/** primary key columns input for table: week_objectives */
export type Week_Objectives_Pk_Columns_Input = {
  id: Scalars['bigint']['input'];
};

/** select columns of table "week_objectives" */
export enum Week_Objectives_Select_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Metric = 'metric',
  /** column name */
  Notes = 'notes',
  /** column name */
  PlannerManaged = 'planner_managed',
  /** column name */
  Sport = 'sport',
  /** column name */
  Target = 'target',
  /** column name */
  Week = 'week'
}

/** select "week_objectives_aggregate_bool_exp_bool_and_arguments_columns" columns of table "week_objectives" */
export enum Week_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  PlannerManaged = 'planner_managed'
}

/** select "week_objectives_aggregate_bool_exp_bool_or_arguments_columns" columns of table "week_objectives" */
export enum Week_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  PlannerManaged = 'planner_managed'
}

/** input type for updating data in table "week_objectives" */
export type Week_Objectives_Set_Input = {
  metric?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  planner_managed?: InputMaybe<Scalars['Boolean']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
  target?: InputMaybe<Scalars['numeric']['input']>;
  week?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Week_Objectives_Stddev_Fields = {
  __typename?: 'week_objectives_stddev_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "week_objectives" */
export type Week_Objectives_Stddev_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Week_Objectives_Stddev_Pop_Fields = {
  __typename?: 'week_objectives_stddev_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "week_objectives" */
export type Week_Objectives_Stddev_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Week_Objectives_Stddev_Samp_Fields = {
  __typename?: 'week_objectives_stddev_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "week_objectives" */
export type Week_Objectives_Stddev_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "week_objectives" */
export type Week_Objectives_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Week_Objectives_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Week_Objectives_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['bigint']['input']>;
  metric?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  planner_managed?: InputMaybe<Scalars['Boolean']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
  target?: InputMaybe<Scalars['numeric']['input']>;
  week?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Week_Objectives_Sum_Fields = {
  __typename?: 'week_objectives_sum_fields';
  id?: Maybe<Scalars['bigint']['output']>;
  target?: Maybe<Scalars['numeric']['output']>;
};

/** order by sum() on columns of table "week_objectives" */
export type Week_Objectives_Sum_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** update columns of table "week_objectives" */
export enum Week_Objectives_Update_Column {
  /** column name */
  Metric = 'metric',
  /** column name */
  Notes = 'notes',
  /** column name */
  PlannerManaged = 'planner_managed',
  /** column name */
  Sport = 'sport',
  /** column name */
  Target = 'target',
  /** column name */
  Week = 'week'
}

export type Week_Objectives_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Week_Objectives_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Week_Objectives_Set_Input>;
  /** filter the rows which have to be updated */
  where: Week_Objectives_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Week_Objectives_Var_Pop_Fields = {
  __typename?: 'week_objectives_var_pop_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "week_objectives" */
export type Week_Objectives_Var_Pop_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Week_Objectives_Var_Samp_Fields = {
  __typename?: 'week_objectives_var_samp_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "week_objectives" */
export type Week_Objectives_Var_Samp_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Week_Objectives_Variance_Fields = {
  __typename?: 'week_objectives_variance_fields';
  id?: Maybe<Scalars['Float']['output']>;
  target?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "week_objectives" */
export type Week_Objectives_Variance_Order_By = {
  id?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
};

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export type GeneratedBoolean_Comparison_Exp = {
  _eq?: boolean | null | undefined;
  _gt?: boolean | null | undefined;
  _gte?: boolean | null | undefined;
  _in?: Array<boolean> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: boolean | null | undefined;
  _lte?: boolean | null | undefined;
  _neq?: boolean | null | undefined;
  _nin?: Array<boolean> | null | undefined;
};

/** Boolean expression to compare columns of type "Float". All fields are combined with logical 'AND'. */
export type GeneratedFloat_Comparison_Exp = {
  _eq?: number | null | undefined;
  _gt?: number | null | undefined;
  _gte?: number | null | undefined;
  _in?: Array<number> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: number | null | undefined;
  _lte?: number | null | undefined;
  _neq?: number | null | undefined;
  _nin?: Array<number> | null | undefined;
};

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type GeneratedInt_Comparison_Exp = {
  _eq?: number | null | undefined;
  _gt?: number | null | undefined;
  _gte?: number | null | undefined;
  _in?: Array<number> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: number | null | undefined;
  _lte?: number | null | undefined;
  _neq?: number | null | undefined;
  _nin?: Array<number> | null | undefined;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type GeneratedString_Array_Comparison_Exp = {
  /** is the array contained in the given array value */
  _contained_in?: Array<string> | null | undefined;
  /** does the array contain the given value */
  _contains?: Array<string> | null | undefined;
  _eq?: Array<string> | null | undefined;
  _gt?: Array<string> | null | undefined;
  _gte?: Array<string> | null | undefined;
  _in?: Array<Array<string>> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: Array<string> | null | undefined;
  _lte?: Array<string> | null | undefined;
  _neq?: Array<string> | null | undefined;
  _nin?: Array<Array<string>> | null | undefined;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type GeneratedString_Comparison_Exp = {
  _eq?: string | null | undefined;
  _gt?: string | null | undefined;
  _gte?: string | null | undefined;
  /** does the column match the given case-insensitive pattern */
  _ilike?: string | null | undefined;
  _in?: Array<string> | null | undefined;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: string | null | undefined;
  _is_null?: boolean | null | undefined;
  /** does the column match the given pattern */
  _like?: string | null | undefined;
  _lt?: string | null | undefined;
  _lte?: string | null | undefined;
  _neq?: string | null | undefined;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: string | null | undefined;
  _nin?: Array<string> | null | undefined;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: string | null | undefined;
  /** does the column NOT match the given pattern */
  _nlike?: string | null | undefined;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: string | null | undefined;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: string | null | undefined;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: string | null | undefined;
  /** does the column match the given SQL regular expression */
  _similar?: string | null | undefined;
};

export type GeneratedActivities_Aggregate_Bool_Exp = {
  avg?: GeneratedActivities_Aggregate_Bool_Exp_Avg | null | undefined;
  corr?: GeneratedActivities_Aggregate_Bool_Exp_Corr | null | undefined;
  count?: GeneratedActivities_Aggregate_Bool_Exp_Count | null | undefined;
  covar_samp?: GeneratedActivities_Aggregate_Bool_Exp_Covar_Samp | null | undefined;
  max?: GeneratedActivities_Aggregate_Bool_Exp_Max | null | undefined;
  min?: GeneratedActivities_Aggregate_Bool_Exp_Min | null | undefined;
  stddev_samp?: GeneratedActivities_Aggregate_Bool_Exp_Stddev_Samp | null | undefined;
  sum?: GeneratedActivities_Aggregate_Bool_Exp_Sum | null | undefined;
  var_samp?: GeneratedActivities_Aggregate_Bool_Exp_Var_Samp | null | undefined;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Avg = {
  arguments: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Avg_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Corr = {
  arguments: GeneratedActivities_Aggregate_Bool_Exp_Corr_Arguments;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Corr_Arguments = {
  X: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Corr_Arguments_Columns;
  Y: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Corr_Arguments_Columns;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedActivities_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Covar_Samp = {
  arguments: GeneratedActivities_Aggregate_Bool_Exp_Covar_Samp_Arguments;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Covar_Samp_Arguments = {
  X: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
  Y: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Max = {
  arguments: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Max_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Min = {
  arguments: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Min_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Stddev_Samp = {
  arguments: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Sum = {
  arguments: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Sum_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedActivities_Aggregate_Bool_Exp_Var_Samp = {
  arguments: GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivities_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

/** input type for inserting array relation for remote table "activities" */
export type GeneratedActivities_Arr_Rel_Insert_Input = {
  data: Array<GeneratedActivities_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedActivities_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "activities". All fields are combined with a logical 'AND'. */
export type GeneratedActivities_Bool_Exp = {
  _and?: Array<GeneratedActivities_Bool_Exp> | null | undefined;
  _not?: GeneratedActivities_Bool_Exp | null | undefined;
  _or?: Array<GeneratedActivities_Bool_Exp> | null | undefined;
  activity_streams?: GeneratedActivity_Streams_Bool_Exp | null | undefined;
  activity_streams_aggregate?: GeneratedActivity_Streams_Aggregate_Bool_Exp | null | undefined;
  activity_type?: GeneratedString_Comparison_Exp | null | undefined;
  avg_hr?: GeneratedInt_Comparison_Exp | null | undefined;
  avg_power_w?: GeneratedFloat8_Comparison_Exp | null | undefined;
  avg_speed_mps?: GeneratedFloat8_Comparison_Exp | null | undefined;
  caffeine?: GeneratedString_Comparison_Exp | null | undefined;
  calories?: GeneratedInt_Comparison_Exp | null | undefined;
  distance_m?: GeneratedFloat8_Comparison_Exp | null | undefined;
  duration_s?: GeneratedFloat8_Comparison_Exp | null | undefined;
  effort?: GeneratedInt_Comparison_Exp | null | undefined;
  elevation_gain_m?: GeneratedFloat8_Comparison_Exp | null | undefined;
  feeling?: GeneratedInt_Comparison_Exp | null | undefined;
  focus?: GeneratedString_Comparison_Exp | null | undefined;
  food_after?: GeneratedString_Array_Comparison_Exp | null | undefined;
  food_during?: GeneratedString_Array_Comparison_Exp | null | undefined;
  gap?: GeneratedActivity_Gap_Bool_Exp | null | undefined;
  garmin_activity_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  hard_tries?: GeneratedInt_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  max_hr?: GeneratedInt_Comparison_Exp | null | undefined;
  name?: GeneratedString_Comparison_Exp | null | undefined;
  notes?: GeneratedString_Comparison_Exp | null | undefined;
  samples_synced_at?: GeneratedTimestamptz_Comparison_Exp | null | undefined;
  segment_efforts?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  segment_efforts_aggregate?: GeneratedSegment_Efforts_Aggregate_Bool_Exp | null | undefined;
  shoe?: GeneratedShoes_Bool_Exp | null | undefined;
  shoe_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  start_lat?: GeneratedFloat8_Comparison_Exp | null | undefined;
  start_lng?: GeneratedFloat8_Comparison_Exp | null | undefined;
  start_time?: GeneratedTimestamptz_Comparison_Exp | null | undefined;
  strength_exercises?: GeneratedJsonb_Comparison_Exp | null | undefined;
  subtype?: GeneratedString_Comparison_Exp | null | undefined;
  synced_at?: GeneratedTimestamptz_Comparison_Exp | null | undefined;
  weather?: GeneratedString_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "activities" */
export type GeneratedActivities_Constraint =
  /** unique or primary key constraint on columns "garmin_activity_id" */
  | 'activities_garmin_activity_id_key'
  /** unique or primary key constraint on columns "id" */
  | 'activities_pkey';

/** input type for inserting data into table "activities" */
export type GeneratedActivities_Insert_Input = {
  activity_streams?: GeneratedActivity_Streams_Arr_Rel_Insert_Input | null | undefined;
  activity_type?: string | null | undefined;
  avg_hr?: number | null | undefined;
  avg_power_w?: unknown;
  avg_speed_mps?: unknown;
  caffeine?: string | null | undefined;
  calories?: number | null | undefined;
  distance_m?: unknown;
  duration_s?: unknown;
  effort?: number | null | undefined;
  elevation_gain_m?: unknown;
  feeling?: number | null | undefined;
  focus?: string | null | undefined;
  food_after?: Array<string> | null | undefined;
  food_during?: Array<string> | null | undefined;
  gap?: GeneratedActivity_Gap_Obj_Rel_Insert_Input | null | undefined;
  garmin_activity_id?: unknown;
  hard_tries?: number | null | undefined;
  max_hr?: number | null | undefined;
  name?: string | null | undefined;
  notes?: string | null | undefined;
  samples_synced_at?: unknown;
  segment_efforts?: GeneratedSegment_Efforts_Arr_Rel_Insert_Input | null | undefined;
  shoe?: GeneratedShoes_Obj_Rel_Insert_Input | null | undefined;
  shoe_id?: unknown;
  start_lat?: unknown;
  start_lng?: unknown;
  start_time?: unknown;
  strength_exercises?: unknown;
  subtype?: string | null | undefined;
  synced_at?: unknown;
  weather?: string | null | undefined;
};

/** input type for inserting object relation for remote table "activities" */
export type GeneratedActivities_Obj_Rel_Insert_Input = {
  data: GeneratedActivities_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedActivities_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "activities" */
export type GeneratedActivities_On_Conflict = {
  constraint: GeneratedActivities_Constraint;
  update_columns?: Array<GeneratedActivities_Update_Column>;
  where?: GeneratedActivities_Bool_Exp | null | undefined;
};

/** select columns of table "activities" */
export type GeneratedActivities_Select_Column =
  /** column name */
  | 'activity_type'
  /** column name */
  | 'avg_hr'
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'caffeine'
  /** column name */
  | 'calories'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'effort'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'feeling'
  /** column name */
  | 'focus'
  /** column name */
  | 'food_after'
  /** column name */
  | 'food_during'
  /** column name */
  | 'garmin_activity_id'
  /** column name */
  | 'hard_tries'
  /** column name */
  | 'id'
  /** column name */
  | 'max_hr'
  /** column name */
  | 'name'
  /** column name */
  | 'notes'
  /** column name */
  | 'samples_synced_at'
  /** column name */
  | 'shoe_id'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng'
  /** column name */
  | 'start_time'
  /** column name */
  | 'strength_exercises'
  /** column name */
  | 'subtype'
  /** column name */
  | 'synced_at'
  /** column name */
  | 'weather';

/** select "activities_aggregate_bool_exp_avg_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Avg_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_corr_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Corr_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_covar_samp_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_max_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Max_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_min_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Min_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_stddev_samp_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_sum_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Sum_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** select "activities_aggregate_bool_exp_var_samp_arguments_columns" columns of table "activities" */
export type GeneratedActivities_Select_Column_Activities_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns =
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng';

/** input type for updating data in table "activities" */
export type GeneratedActivities_Set_Input = {
  activity_type?: string | null | undefined;
  avg_hr?: number | null | undefined;
  avg_power_w?: unknown;
  avg_speed_mps?: unknown;
  caffeine?: string | null | undefined;
  calories?: number | null | undefined;
  distance_m?: unknown;
  duration_s?: unknown;
  effort?: number | null | undefined;
  elevation_gain_m?: unknown;
  feeling?: number | null | undefined;
  focus?: string | null | undefined;
  food_after?: Array<string> | null | undefined;
  food_during?: Array<string> | null | undefined;
  garmin_activity_id?: unknown;
  hard_tries?: number | null | undefined;
  max_hr?: number | null | undefined;
  name?: string | null | undefined;
  notes?: string | null | undefined;
  samples_synced_at?: unknown;
  shoe_id?: unknown;
  start_lat?: unknown;
  start_lng?: unknown;
  start_time?: unknown;
  strength_exercises?: unknown;
  subtype?: string | null | undefined;
  synced_at?: unknown;
  weather?: string | null | undefined;
};

/** update columns of table "activities" */
export type GeneratedActivities_Update_Column =
  /** column name */
  | 'activity_type'
  /** column name */
  | 'avg_hr'
  /** column name */
  | 'avg_power_w'
  /** column name */
  | 'avg_speed_mps'
  /** column name */
  | 'caffeine'
  /** column name */
  | 'calories'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'duration_s'
  /** column name */
  | 'effort'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'feeling'
  /** column name */
  | 'focus'
  /** column name */
  | 'food_after'
  /** column name */
  | 'food_during'
  /** column name */
  | 'garmin_activity_id'
  /** column name */
  | 'hard_tries'
  /** column name */
  | 'max_hr'
  /** column name */
  | 'name'
  /** column name */
  | 'notes'
  /** column name */
  | 'samples_synced_at'
  /** column name */
  | 'shoe_id'
  /** column name */
  | 'start_lat'
  /** column name */
  | 'start_lng'
  /** column name */
  | 'start_time'
  /** column name */
  | 'strength_exercises'
  /** column name */
  | 'subtype'
  /** column name */
  | 'synced_at'
  /** column name */
  | 'weather';

/** Boolean expression to filter rows from the table "activity_gap". All fields are combined with a logical 'AND'. */
export type GeneratedActivity_Gap_Bool_Exp = {
  _and?: Array<GeneratedActivity_Gap_Bool_Exp> | null | undefined;
  _not?: GeneratedActivity_Gap_Bool_Exp | null | undefined;
  _or?: Array<GeneratedActivity_Gap_Bool_Exp> | null | undefined;
  activity_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  gap_ratio?: GeneratedFloat_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "activity_gap" */
export type GeneratedActivity_Gap_Constraint =
  /** unique or primary key constraint on columns "activity_id" */
  | 'activity_gap_activity_id_idx';

/** input type for inserting data into table "activity_gap" */
export type GeneratedActivity_Gap_Insert_Input = {
  activity_id?: unknown;
  gap_ratio?: number | null | undefined;
};

/** input type for inserting object relation for remote table "activity_gap" */
export type GeneratedActivity_Gap_Obj_Rel_Insert_Input = {
  data: GeneratedActivity_Gap_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedActivity_Gap_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "activity_gap" */
export type GeneratedActivity_Gap_On_Conflict = {
  constraint: GeneratedActivity_Gap_Constraint;
  update_columns?: Array<GeneratedActivity_Gap_Update_Column>;
  where?: GeneratedActivity_Gap_Bool_Exp | null | undefined;
};

/** update columns of table "activity_gap" */
export type GeneratedActivity_Gap_Update_Column =
  /** column name */
  | 'activity_id'
  /** column name */
  | 'gap_ratio';

export type GeneratedActivity_Streams_Aggregate_Bool_Exp = {
  count?: GeneratedActivity_Streams_Aggregate_Bool_Exp_Count | null | undefined;
};

export type GeneratedActivity_Streams_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedActivity_Streams_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedActivity_Streams_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

/** input type for inserting array relation for remote table "activity_streams" */
export type GeneratedActivity_Streams_Arr_Rel_Insert_Input = {
  data: Array<GeneratedActivity_Streams_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedActivity_Streams_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "activity_streams". All fields are combined with a logical 'AND'. */
export type GeneratedActivity_Streams_Bool_Exp = {
  _and?: Array<GeneratedActivity_Streams_Bool_Exp> | null | undefined;
  _not?: GeneratedActivity_Streams_Bool_Exp | null | undefined;
  _or?: Array<GeneratedActivity_Streams_Bool_Exp> | null | undefined;
  activity?: GeneratedActivities_Bool_Exp | null | undefined;
  activity_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  payload?: GeneratedJsonb_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "activity_streams" */
export type GeneratedActivity_Streams_Constraint =
  /** unique or primary key constraint on columns "activity_id" */
  | 'activity_streams_activity_id_key'
  /** unique or primary key constraint on columns "id" */
  | 'activity_streams_pkey';

/** input type for inserting data into table "activity_streams" */
export type GeneratedActivity_Streams_Insert_Input = {
  activity?: GeneratedActivities_Obj_Rel_Insert_Input | null | undefined;
  activity_id?: unknown;
  payload?: unknown;
};

/** on_conflict condition type for table "activity_streams" */
export type GeneratedActivity_Streams_On_Conflict = {
  constraint: GeneratedActivity_Streams_Constraint;
  update_columns?: Array<GeneratedActivity_Streams_Update_Column>;
  where?: GeneratedActivity_Streams_Bool_Exp | null | undefined;
};

/** select columns of table "activity_streams" */
export type GeneratedActivity_Streams_Select_Column =
  /** column name */
  | 'activity_id'
  /** column name */
  | 'id'
  /** column name */
  | 'payload';

/** update columns of table "activity_streams" */
export type GeneratedActivity_Streams_Update_Column =
  /** column name */
  | 'activity_id'
  /** column name */
  | 'payload';

/** Boolean expression to compare columns of type "bigint". All fields are combined with logical 'AND'. */
export type GeneratedBigint_Comparison_Exp = {
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
export type GeneratedDate_Comparison_Exp = {
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

export type GeneratedDay_Plans_Aggregate_Bool_Exp = {
  count?: GeneratedDay_Plans_Aggregate_Bool_Exp_Count | null | undefined;
};

export type GeneratedDay_Plans_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedDay_Plans_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedDay_Plans_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

/** input type for inserting array relation for remote table "day_plans" */
export type GeneratedDay_Plans_Arr_Rel_Insert_Input = {
  data: Array<GeneratedDay_Plans_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedDay_Plans_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "day_plans". All fields are combined with a logical 'AND'. */
export type GeneratedDay_Plans_Bool_Exp = {
  _and?: Array<GeneratedDay_Plans_Bool_Exp> | null | undefined;
  _not?: GeneratedDay_Plans_Bool_Exp | null | undefined;
  _or?: Array<GeneratedDay_Plans_Bool_Exp> | null | undefined;
  date?: GeneratedDate_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  note?: GeneratedString_Comparison_Exp | null | undefined;
  sport?: GeneratedString_Comparison_Exp | null | undefined;
  sportBySport?: GeneratedSports_Bool_Exp | null | undefined;
};

/** unique or primary key constraints on table "day_plans" */
export type GeneratedDay_Plans_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'day_plans_pkey';

/** input type for inserting data into table "day_plans" */
export type GeneratedDay_Plans_Insert_Input = {
  date?: unknown;
  distance_m?: unknown;
  duration_min?: number | null | undefined;
  effort?: number | null | undefined;
  elevation_gain_m?: unknown;
  note?: string | null | undefined;
  source?: string | null | undefined;
  sport?: string | null | undefined;
  sportBySport?: GeneratedSports_Obj_Rel_Insert_Input | null | undefined;
};

/** on_conflict condition type for table "day_plans" */
export type GeneratedDay_Plans_On_Conflict = {
  constraint: GeneratedDay_Plans_Constraint;
  update_columns?: Array<GeneratedDay_Plans_Update_Column>;
  where?: GeneratedDay_Plans_Bool_Exp | null | undefined;
};

/** select columns of table "day_plans" */
export type GeneratedDay_Plans_Select_Column =
  /** column name */
  | 'date'
  /** column name */
  | 'id'
  /** column name */
  | 'note'
  /** column name */
  | 'sport';

/** input type for updating data in table "day_plans" */
export type GeneratedDay_Plans_Set_Input = {
  date?: unknown;
  distance_m?: unknown;
  duration_min?: number | null | undefined;
  effort?: number | null | undefined;
  elevation_gain_m?: unknown;
  note?: string | null | undefined;
  sport?: string | null | undefined;
};

/** update columns of table "day_plans" */
export type GeneratedDay_Plans_Update_Column =
  /** column name */
  | 'date'
  /** column name */
  | 'note'
  /** column name */
  | 'sport';

/** input type for updating data in table "exercises" */
export type GeneratedExercises_Set_Input = {
  categories?: Array<string> | null | undefined;
  name?: string | null | undefined;
};

/** Boolean expression to compare columns of type "float8". All fields are combined with logical 'AND'. */
export type GeneratedFloat8_Comparison_Exp = {
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

export type GeneratedGeography_Cast_Exp = {
  geometry?: GeneratedGeometry_Comparison_Exp | null | undefined;
};

/** Boolean expression to compare columns of type "geography". All fields are combined with logical 'AND'. */
export type GeneratedGeography_Comparison_Exp = {
  _cast?: GeneratedGeography_Cast_Exp | null | undefined;
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
  /** is the column within a given distance from the given geography value */
  _st_d_within?: GeneratedSt_D_Within_Geography_Input | null | undefined;
  /** does the column spatially intersect the given geography value */
  _st_intersects?: unknown;
};

export type GeneratedGeometry_Cast_Exp = {
  geography?: GeneratedGeography_Comparison_Exp | null | undefined;
};

/** Boolean expression to compare columns of type "geometry". All fields are combined with logical 'AND'. */
export type GeneratedGeometry_Comparison_Exp = {
  _cast?: GeneratedGeometry_Cast_Exp | null | undefined;
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
  /** is the column within a given 3D distance from the given geometry value */
  _st_3d_d_within?: GeneratedSt_D_Within_Input | null | undefined;
  /** does the column spatially intersect the given geometry value in 3D */
  _st_3d_intersects?: unknown;
  /** does the column contain the given geometry value */
  _st_contains?: unknown;
  /** does the column cross the given geometry value */
  _st_crosses?: unknown;
  /** is the column within a given distance from the given geometry value */
  _st_d_within?: GeneratedSt_D_Within_Input | null | undefined;
  /** is the column equal to given geometry value (directionality is ignored) */
  _st_equals?: unknown;
  /** does the column spatially intersect the given geometry value */
  _st_intersects?: unknown;
  /** does the column 'spatially overlap' (intersect but not completely contain) the given geometry value */
  _st_overlaps?: unknown;
  /** does the column have atleast one point in common with the given geometry value */
  _st_touches?: unknown;
  /** is the column contained in the given geometry value */
  _st_within?: unknown;
};

export type GeneratedJournal_Entries_Aggregate_Bool_Exp = {
  count?: GeneratedJournal_Entries_Aggregate_Bool_Exp_Count | null | undefined;
};

export type GeneratedJournal_Entries_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedJournal_Entries_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedJournal_Entries_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

/** input type for inserting array relation for remote table "journal_entries" */
export type GeneratedJournal_Entries_Arr_Rel_Insert_Input = {
  data: Array<GeneratedJournal_Entries_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedJournal_Entries_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "journal_entries". All fields are combined with a logical 'AND'. */
export type GeneratedJournal_Entries_Bool_Exp = {
  _and?: Array<GeneratedJournal_Entries_Bool_Exp> | null | undefined;
  _not?: GeneratedJournal_Entries_Bool_Exp | null | undefined;
  _or?: Array<GeneratedJournal_Entries_Bool_Exp> | null | undefined;
  data?: GeneratedJsonb_Comparison_Exp | null | undefined;
  end_date?: GeneratedDate_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  journalKindByKind?: GeneratedJournal_Kinds_Bool_Exp | null | undefined;
  kind?: GeneratedString_Comparison_Exp | null | undefined;
  note?: GeneratedString_Comparison_Exp | null | undefined;
  severity?: GeneratedSmallint_Comparison_Exp | null | undefined;
  start_date?: GeneratedDate_Comparison_Exp | null | undefined;
  title?: GeneratedString_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "journal_entries" */
export type GeneratedJournal_Entries_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'journal_entries_pkey';

/** input type for inserting data into table "journal_entries" */
export type GeneratedJournal_Entries_Insert_Input = {
  data?: unknown;
  end_date?: unknown;
  journalKindByKind?: GeneratedJournal_Kinds_Obj_Rel_Insert_Input | null | undefined;
  kind?: string | null | undefined;
  note?: string | null | undefined;
  severity?: unknown;
  start_date?: unknown;
  title?: string | null | undefined;
};

/** on_conflict condition type for table "journal_entries" */
export type GeneratedJournal_Entries_On_Conflict = {
  constraint: GeneratedJournal_Entries_Constraint;
  update_columns?: Array<GeneratedJournal_Entries_Update_Column>;
  where?: GeneratedJournal_Entries_Bool_Exp | null | undefined;
};

/** select columns of table "journal_entries" */
export type GeneratedJournal_Entries_Select_Column =
  /** column name */
  | 'data'
  /** column name */
  | 'end_date'
  /** column name */
  | 'id'
  /** column name */
  | 'kind'
  /** column name */
  | 'note'
  /** column name */
  | 'severity'
  /** column name */
  | 'start_date'
  /** column name */
  | 'title';

/** input type for updating data in table "journal_entries" */
export type GeneratedJournal_Entries_Set_Input = {
  data?: unknown;
  end_date?: unknown;
  kind?: string | null | undefined;
  note?: string | null | undefined;
  severity?: unknown;
  start_date?: unknown;
  title?: string | null | undefined;
};

/** update columns of table "journal_entries" */
export type GeneratedJournal_Entries_Update_Column =
  /** column name */
  | 'data'
  /** column name */
  | 'end_date'
  /** column name */
  | 'kind'
  /** column name */
  | 'note'
  /** column name */
  | 'severity'
  /** column name */
  | 'start_date'
  /** column name */
  | 'title';

/** Boolean expression to filter rows from the table "journal_kinds". All fields are combined with a logical 'AND'. */
export type GeneratedJournal_Kinds_Bool_Exp = {
  _and?: Array<GeneratedJournal_Kinds_Bool_Exp> | null | undefined;
  _not?: GeneratedJournal_Kinds_Bool_Exp | null | undefined;
  _or?: Array<GeneratedJournal_Kinds_Bool_Exp> | null | undefined;
  color?: GeneratedString_Comparison_Exp | null | undefined;
  entries?: GeneratedJournal_Entries_Bool_Exp | null | undefined;
  entries_aggregate?: GeneratedJournal_Entries_Aggregate_Bool_Exp | null | undefined;
  has_severity?: GeneratedBoolean_Comparison_Exp | null | undefined;
  icon?: GeneratedString_Comparison_Exp | null | undefined;
  label?: GeneratedString_Comparison_Exp | null | undefined;
  sort_order?: GeneratedInt_Comparison_Exp | null | undefined;
  value?: GeneratedString_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "journal_kinds" */
export type GeneratedJournal_Kinds_Constraint =
  /** unique or primary key constraint on columns "value" */
  | 'journal_kinds_pkey'
  /** unique or primary key constraint on columns "sort_order" */
  | 'journal_kinds_sort_order_key';

/** input type for inserting data into table "journal_kinds" */
export type GeneratedJournal_Kinds_Insert_Input = {
  color?: string | null | undefined;
  entries?: GeneratedJournal_Entries_Arr_Rel_Insert_Input | null | undefined;
  has_severity?: boolean | null | undefined;
  icon?: string | null | undefined;
  label?: string | null | undefined;
  sort_order?: number | null | undefined;
  value?: string | null | undefined;
};

/** input type for inserting object relation for remote table "journal_kinds" */
export type GeneratedJournal_Kinds_Obj_Rel_Insert_Input = {
  data: GeneratedJournal_Kinds_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedJournal_Kinds_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "journal_kinds" */
export type GeneratedJournal_Kinds_On_Conflict = {
  constraint: GeneratedJournal_Kinds_Constraint;
  update_columns?: Array<GeneratedJournal_Kinds_Update_Column>;
  where?: GeneratedJournal_Kinds_Bool_Exp | null | undefined;
};

/** update columns of table "journal_kinds" */
export type GeneratedJournal_Kinds_Update_Column =
  /** column name */
  | 'color'
  /** column name */
  | 'has_severity'
  /** column name */
  | 'icon'
  /** column name */
  | 'label'
  /** column name */
  | 'sort_order'
  /** column name */
  | 'value';

export type GeneratedJsonb_Cast_Exp = {
  String?: GeneratedString_Comparison_Exp | null | undefined;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type GeneratedJsonb_Comparison_Exp = {
  _cast?: GeneratedJsonb_Cast_Exp | null | undefined;
  /** is the column contained in the given json value */
  _contained_in?: unknown;
  /** does the column contain the given json value at the top level */
  _contains?: unknown;
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  /** does the string exist as a top-level key in the column */
  _has_key?: string | null | undefined;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: Array<string> | null | undefined;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: Array<string> | null | undefined;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  /** does the jsonpath return any item for the specified JSON value */
  _jsonb_path_exists?: string | null | undefined;
  /** does the jsonpath predicate check return true for the specified JSON value */
  _jsonb_path_match?: string | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

/** Boolean expression to compare columns of type "numeric". All fields are combined with logical 'AND'. */
export type GeneratedNumeric_Comparison_Exp = {
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

/** input type for inserting data into table "races" */
export type GeneratedRaces_Insert_Input = {
  date?: unknown;
  distance_m?: unknown;
  elevation_gain_m?: unknown;
  name?: string | null | undefined;
  priority?: string | null | undefined;
};

/** input type for updating data in table "races" */
export type GeneratedRaces_Set_Input = {
  date?: unknown;
  distance_m?: unknown;
  elevation_gain_m?: unknown;
  name?: string | null | undefined;
  priority?: string | null | undefined;
};

/** Boolean expression to filter rows from the table "seasons". All fields are combined with a logical 'AND'. */
export type GeneratedSeasons_Bool_Exp = {
  _and?: Array<GeneratedSeasons_Bool_Exp> | null | undefined;
  _not?: GeneratedSeasons_Bool_Exp | null | undefined;
  _or?: Array<GeneratedSeasons_Bool_Exp> | null | undefined;
  description?: GeneratedString_Comparison_Exp | null | undefined;
  end_week?: GeneratedDate_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  name?: GeneratedString_Comparison_Exp | null | undefined;
  start_week?: GeneratedDate_Comparison_Exp | null | undefined;
  training_blocks?: GeneratedTraining_Blocks_Bool_Exp | null | undefined;
  training_blocks_aggregate?: GeneratedTraining_Blocks_Aggregate_Bool_Exp | null | undefined;
};

/** unique or primary key constraints on table "seasons" */
export type GeneratedSeasons_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'seasons_pkey';

/** input type for inserting data into table "seasons" */
export type GeneratedSeasons_Insert_Input = {
  description?: string | null | undefined;
  end_week?: unknown;
  name?: string | null | undefined;
  start_week?: unknown;
  training_blocks?: GeneratedTraining_Blocks_Arr_Rel_Insert_Input | null | undefined;
};

/** input type for inserting object relation for remote table "seasons" */
export type GeneratedSeasons_Obj_Rel_Insert_Input = {
  data: GeneratedSeasons_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedSeasons_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "seasons" */
export type GeneratedSeasons_On_Conflict = {
  constraint: GeneratedSeasons_Constraint;
  update_columns?: Array<GeneratedSeasons_Update_Column>;
  where?: GeneratedSeasons_Bool_Exp | null | undefined;
};

/** update columns of table "seasons" */
export type GeneratedSeasons_Update_Column =
  /** column name */
  | 'description'
  /** column name */
  | 'end_week'
  /** column name */
  | 'name'
  /** column name */
  | 'start_week';

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp = {
  avg?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Avg | null | undefined;
  corr?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Corr | null | undefined;
  count?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Count | null | undefined;
  covar_samp?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Covar_Samp | null | undefined;
  max?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Max | null | undefined;
  min?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Min | null | undefined;
  stddev_samp?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Stddev_Samp | null | undefined;
  sum?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Sum | null | undefined;
  var_samp?: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Var_Samp | null | undefined;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Avg = {
  arguments: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Avg_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Corr = {
  arguments: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Corr_Arguments;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Corr_Arguments = {
  X: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments_Columns;
  Y: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments_Columns;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedSegment_Efforts_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Covar_Samp = {
  arguments: GeneratedSegment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments = {
  X: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
  Y: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Max = {
  arguments: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Max_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Min = {
  arguments: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Min_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Stddev_Samp = {
  arguments: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Sum = {
  arguments: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Sum_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

export type GeneratedSegment_Efforts_Aggregate_Bool_Exp_Var_Samp = {
  arguments: GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  predicate: GeneratedFloat8_Comparison_Exp;
};

/** input type for inserting array relation for remote table "segment_efforts" */
export type GeneratedSegment_Efforts_Arr_Rel_Insert_Input = {
  data: Array<GeneratedSegment_Efforts_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedSegment_Efforts_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "segment_efforts". All fields are combined with a logical 'AND'. */
export type GeneratedSegment_Efforts_Bool_Exp = {
  _and?: Array<GeneratedSegment_Efforts_Bool_Exp> | null | undefined;
  _not?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  _or?: Array<GeneratedSegment_Efforts_Bool_Exp> | null | undefined;
  activity?: GeneratedActivities_Bool_Exp | null | undefined;
  activity_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  ascent_m?: GeneratedFloat_Comparison_Exp | null | undefined;
  avg_hr?: GeneratedFloat_Comparison_Exp | null | undefined;
  descent_m?: GeneratedFloat_Comparison_Exp | null | undefined;
  distance_m?: GeneratedFloat8_Comparison_Exp | null | undefined;
  elapsed_s?: GeneratedInt_Comparison_Exp | null | undefined;
  ended_at?: GeneratedTimestamptz_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  max_hr?: GeneratedSmallint_Comparison_Exp | null | undefined;
  segment?: GeneratedSegments_Bool_Exp | null | undefined;
  segment_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  started_at?: GeneratedTimestamptz_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "segment_efforts" */
export type GeneratedSegment_Efforts_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'segment_efforts_pkey'
  /** unique or primary key constraint on columns "started_at", "segment_id", "activity_id" */
  | 'segment_efforts_unique';

/** input type for inserting data into table "segment_efforts" */
export type GeneratedSegment_Efforts_Insert_Input = {
  activity?: GeneratedActivities_Obj_Rel_Insert_Input | null | undefined;
  activity_id?: unknown;
  ascent_m?: number | null | undefined;
  avg_hr?: number | null | undefined;
  descent_m?: number | null | undefined;
  distance_m?: unknown;
  elapsed_s?: number | null | undefined;
  ended_at?: unknown;
  max_hr?: unknown;
  segment?: GeneratedSegments_Obj_Rel_Insert_Input | null | undefined;
  segment_id?: unknown;
  started_at?: unknown;
};

/** on_conflict condition type for table "segment_efforts" */
export type GeneratedSegment_Efforts_On_Conflict = {
  constraint: GeneratedSegment_Efforts_Constraint;
  update_columns?: Array<GeneratedSegment_Efforts_Update_Column>;
  where?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
};

/** select columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column =
  /** column name */
  | 'activity_id'
  /** column name */
  | 'ascent_m'
  /** column name */
  | 'avg_hr'
  /** column name */
  | 'descent_m'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'elapsed_s'
  /** column name */
  | 'ended_at'
  /** column name */
  | 'id'
  /** column name */
  | 'max_hr'
  /** column name */
  | 'segment_id'
  /** column name */
  | 'started_at';

/** select "segment_efforts_aggregate_bool_exp_avg_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Avg_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_corr_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Corr_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_covar_samp_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Covar_Samp_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_max_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Max_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_min_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Min_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_stddev_samp_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Stddev_Samp_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_sum_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Sum_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** select "segment_efforts_aggregate_bool_exp_var_samp_arguments_columns" columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Select_Column_Segment_Efforts_Aggregate_Bool_Exp_Var_Samp_Arguments_Columns =
  /** column name */
  | 'distance_m';

/** update columns of table "segment_efforts" */
export type GeneratedSegment_Efforts_Update_Column =
  /** column name */
  | 'activity_id'
  /** column name */
  | 'ascent_m'
  /** column name */
  | 'avg_hr'
  /** column name */
  | 'descent_m'
  /** column name */
  | 'distance_m'
  /** column name */
  | 'elapsed_s'
  /** column name */
  | 'ended_at'
  /** column name */
  | 'max_hr'
  /** column name */
  | 'segment_id'
  /** column name */
  | 'started_at';

/** Boolean expression to filter rows from the table "segments". All fields are combined with a logical 'AND'. */
export type GeneratedSegments_Bool_Exp = {
  _and?: Array<GeneratedSegments_Bool_Exp> | null | undefined;
  _not?: GeneratedSegments_Bool_Exp | null | undefined;
  _or?: Array<GeneratedSegments_Bool_Exp> | null | undefined;
  created_at?: GeneratedTimestamptz_Comparison_Exp | null | undefined;
  efforts?: GeneratedSegment_Efforts_Bool_Exp | null | undefined;
  efforts_aggregate?: GeneratedSegment_Efforts_Aggregate_Bool_Exp | null | undefined;
  elevation_delta_m?: GeneratedFloat8_Comparison_Exp | null | undefined;
  elevation_gain_m?: GeneratedFloat8_Comparison_Exp | null | undefined;
  geom?: GeneratedGeometry_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  length_m?: GeneratedFloat8_Comparison_Exp | null | undefined;
  name?: GeneratedString_Comparison_Exp | null | undefined;
  source_activity?: GeneratedActivities_Bool_Exp | null | undefined;
  source_activity_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  sport?: GeneratedString_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "segments" */
export type GeneratedSegments_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'segments_pkey';

/** input type for inserting data into table "segments" */
export type GeneratedSegments_Insert_Input = {
  created_at?: unknown;
  efforts?: GeneratedSegment_Efforts_Arr_Rel_Insert_Input | null | undefined;
  elevation_delta_m?: unknown;
  elevation_gain_m?: unknown;
  geom?: unknown;
  length_m?: unknown;
  name?: string | null | undefined;
  source_activity?: GeneratedActivities_Obj_Rel_Insert_Input | null | undefined;
  source_activity_id?: unknown;
  sport?: string | null | undefined;
};

/** input type for inserting object relation for remote table "segments" */
export type GeneratedSegments_Obj_Rel_Insert_Input = {
  data: GeneratedSegments_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedSegments_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "segments" */
export type GeneratedSegments_On_Conflict = {
  constraint: GeneratedSegments_Constraint;
  update_columns?: Array<GeneratedSegments_Update_Column>;
  where?: GeneratedSegments_Bool_Exp | null | undefined;
};

/** update columns of table "segments" */
export type GeneratedSegments_Update_Column =
  /** column name */
  | 'created_at'
  /** column name */
  | 'elevation_delta_m'
  /** column name */
  | 'elevation_gain_m'
  /** column name */
  | 'geom'
  /** column name */
  | 'length_m'
  /** column name */
  | 'name'
  /** column name */
  | 'source_activity_id'
  /** column name */
  | 'sport';

export type GeneratedShoes_Aggregate_Bool_Exp = {
  bool_and?: GeneratedShoes_Aggregate_Bool_Exp_Bool_And | null | undefined;
  bool_or?: GeneratedShoes_Aggregate_Bool_Exp_Bool_Or | null | undefined;
  count?: GeneratedShoes_Aggregate_Bool_Exp_Count | null | undefined;
};

export type GeneratedShoes_Aggregate_Bool_Exp_Bool_And = {
  arguments: GeneratedShoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedShoes_Bool_Exp | null | undefined;
  predicate: GeneratedBoolean_Comparison_Exp;
};

export type GeneratedShoes_Aggregate_Bool_Exp_Bool_Or = {
  arguments: GeneratedShoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedShoes_Bool_Exp | null | undefined;
  predicate: GeneratedBoolean_Comparison_Exp;
};

export type GeneratedShoes_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedShoes_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedShoes_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

/** input type for inserting array relation for remote table "shoes" */
export type GeneratedShoes_Arr_Rel_Insert_Input = {
  data: Array<GeneratedShoes_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedShoes_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "shoes". All fields are combined with a logical 'AND'. */
export type GeneratedShoes_Bool_Exp = {
  _and?: Array<GeneratedShoes_Bool_Exp> | null | undefined;
  _not?: GeneratedShoes_Bool_Exp | null | undefined;
  _or?: Array<GeneratedShoes_Bool_Exp> | null | undefined;
  activities?: GeneratedActivities_Bool_Exp | null | undefined;
  activities_aggregate?: GeneratedActivities_Aggregate_Bool_Exp | null | undefined;
  archived?: GeneratedBoolean_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  image_url?: GeneratedString_Comparison_Exp | null | undefined;
  name?: GeneratedString_Comparison_Exp | null | undefined;
  shoe_sport?: GeneratedSports_Bool_Exp | null | undefined;
  sport?: GeneratedString_Comparison_Exp | null | undefined;
  starting_km?: GeneratedNumeric_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "shoes" */
export type GeneratedShoes_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'shoes_pkey';

/** input type for inserting data into table "shoes" */
export type GeneratedShoes_Insert_Input = {
  activities?: GeneratedActivities_Arr_Rel_Insert_Input | null | undefined;
  archived?: boolean | null | undefined;
  image_url?: string | null | undefined;
  name?: string | null | undefined;
  shoe_sport?: GeneratedSports_Obj_Rel_Insert_Input | null | undefined;
  sport?: string | null | undefined;
  starting_km?: unknown;
};

/** input type for inserting object relation for remote table "shoes" */
export type GeneratedShoes_Obj_Rel_Insert_Input = {
  data: GeneratedShoes_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedShoes_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "shoes" */
export type GeneratedShoes_On_Conflict = {
  constraint: GeneratedShoes_Constraint;
  update_columns?: Array<GeneratedShoes_Update_Column>;
  where?: GeneratedShoes_Bool_Exp | null | undefined;
};

/** select columns of table "shoes" */
export type GeneratedShoes_Select_Column =
  /** column name */
  | 'archived'
  /** column name */
  | 'id'
  /** column name */
  | 'image_url'
  /** column name */
  | 'name'
  /** column name */
  | 'sport'
  /** column name */
  | 'starting_km';

/** select "shoes_aggregate_bool_exp_bool_and_arguments_columns" columns of table "shoes" */
export type GeneratedShoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_And_Arguments_Columns =
  /** column name */
  | 'archived';

/** select "shoes_aggregate_bool_exp_bool_or_arguments_columns" columns of table "shoes" */
export type GeneratedShoes_Select_Column_Shoes_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns =
  /** column name */
  | 'archived';

/** update columns of table "shoes" */
export type GeneratedShoes_Update_Column =
  /** column name */
  | 'archived'
  /** column name */
  | 'image_url'
  /** column name */
  | 'name'
  /** column name */
  | 'sport'
  /** column name */
  | 'starting_km';

/** Boolean expression to compare columns of type "smallint". All fields are combined with logical 'AND'. */
export type GeneratedSmallint_Comparison_Exp = {
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

/** Boolean expression to filter rows from the table "sports". All fields are combined with a logical 'AND'. */
export type GeneratedSports_Bool_Exp = {
  _and?: Array<GeneratedSports_Bool_Exp> | null | undefined;
  _not?: GeneratedSports_Bool_Exp | null | undefined;
  _or?: Array<GeneratedSports_Bool_Exp> | null | undefined;
  day_plans?: GeneratedDay_Plans_Bool_Exp | null | undefined;
  day_plans_aggregate?: GeneratedDay_Plans_Aggregate_Bool_Exp | null | undefined;
  label?: GeneratedString_Comparison_Exp | null | undefined;
  shoes?: GeneratedShoes_Bool_Exp | null | undefined;
  shoes_aggregate?: GeneratedShoes_Aggregate_Bool_Exp | null | undefined;
  sort_order?: GeneratedInt_Comparison_Exp | null | undefined;
  value?: GeneratedString_Comparison_Exp | null | undefined;
  week_objectives?: GeneratedWeek_Objectives_Bool_Exp | null | undefined;
  week_objectives_aggregate?: GeneratedWeek_Objectives_Aggregate_Bool_Exp | null | undefined;
};

/** unique or primary key constraints on table "sports" */
export type GeneratedSports_Constraint =
  /** unique or primary key constraint on columns "value" */
  | 'sports_pkey'
  /** unique or primary key constraint on columns "sort_order" */
  | 'sports_sort_order_key';

/** input type for inserting data into table "sports" */
export type GeneratedSports_Insert_Input = {
  day_plans?: GeneratedDay_Plans_Arr_Rel_Insert_Input | null | undefined;
  label?: string | null | undefined;
  shoes?: GeneratedShoes_Arr_Rel_Insert_Input | null | undefined;
  sort_order?: number | null | undefined;
  value?: string | null | undefined;
  week_objectives?: GeneratedWeek_Objectives_Arr_Rel_Insert_Input | null | undefined;
};

/** input type for inserting object relation for remote table "sports" */
export type GeneratedSports_Obj_Rel_Insert_Input = {
  data: GeneratedSports_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedSports_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "sports" */
export type GeneratedSports_On_Conflict = {
  constraint: GeneratedSports_Constraint;
  update_columns?: Array<GeneratedSports_Update_Column>;
  where?: GeneratedSports_Bool_Exp | null | undefined;
};

/** update columns of table "sports" */
export type GeneratedSports_Update_Column =
  /** column name */
  | 'label'
  /** column name */
  | 'sort_order'
  /** column name */
  | 'value';

export type GeneratedSt_D_Within_Geography_Input = {
  distance: number;
  from: unknown;
  use_spheroid?: boolean | null | undefined;
};

export type GeneratedSt_D_Within_Input = {
  distance: number;
  from: unknown;
};

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type GeneratedTimestamptz_Comparison_Exp = {
  _eq?: unknown;
  _gt?: unknown;
  _gte?: unknown;
  _in?: Array<unknown> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: unknown;
  _lte?: unknown;
  _neq?: unknown;
  _nin?: Array<unknown> | null | undefined;
};

export type GeneratedTraining_Blocks_Aggregate_Bool_Exp = {
  count?: GeneratedTraining_Blocks_Aggregate_Bool_Exp_Count | null | undefined;
};

export type GeneratedTraining_Blocks_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedTraining_Blocks_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedTraining_Blocks_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

/** input type for inserting array relation for remote table "training_blocks" */
export type GeneratedTraining_Blocks_Arr_Rel_Insert_Input = {
  data: Array<GeneratedTraining_Blocks_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedTraining_Blocks_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "training_blocks". All fields are combined with a logical 'AND'. */
export type GeneratedTraining_Blocks_Bool_Exp = {
  _and?: Array<GeneratedTraining_Blocks_Bool_Exp> | null | undefined;
  _not?: GeneratedTraining_Blocks_Bool_Exp | null | undefined;
  _or?: Array<GeneratedTraining_Blocks_Bool_Exp> | null | undefined;
  end_week?: GeneratedDate_Comparison_Exp | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  intention?: GeneratedString_Comparison_Exp | null | undefined;
  name?: GeneratedString_Comparison_Exp | null | undefined;
  period?: GeneratedTraining_Periods_Bool_Exp | null | undefined;
  period_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  season?: GeneratedSeasons_Bool_Exp | null | undefined;
  season_id?: GeneratedBigint_Comparison_Exp | null | undefined;
  start_week?: GeneratedDate_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "training_blocks" */
export type GeneratedTraining_Blocks_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'training_blocks_pkey';

/** input type for inserting data into table "training_blocks" */
export type GeneratedTraining_Blocks_Insert_Input = {
  end_week?: unknown;
  intention?: string | null | undefined;
  name?: string | null | undefined;
  period?: GeneratedTraining_Periods_Obj_Rel_Insert_Input | null | undefined;
  period_id?: unknown;
  season?: GeneratedSeasons_Obj_Rel_Insert_Input | null | undefined;
  season_id?: unknown;
  start_week?: unknown;
};

/** on_conflict condition type for table "training_blocks" */
export type GeneratedTraining_Blocks_On_Conflict = {
  constraint: GeneratedTraining_Blocks_Constraint;
  update_columns?: Array<GeneratedTraining_Blocks_Update_Column>;
  where?: GeneratedTraining_Blocks_Bool_Exp | null | undefined;
};

/** select columns of table "training_blocks" */
export type GeneratedTraining_Blocks_Select_Column =
  /** column name */
  | 'end_week'
  /** column name */
  | 'id'
  /** column name */
  | 'intention'
  /** column name */
  | 'name'
  /** column name */
  | 'period_id'
  /** column name */
  | 'season_id'
  /** column name */
  | 'start_week';

/** input type for updating data in table "training_blocks" */
export type GeneratedTraining_Blocks_Set_Input = {
  end_week?: unknown;
  intention?: string | null | undefined;
  name?: string | null | undefined;
  period_id?: unknown;
  season_id?: unknown;
  start_week?: unknown;
};

/** update columns of table "training_blocks" */
export type GeneratedTraining_Blocks_Update_Column =
  /** column name */
  | 'end_week'
  /** column name */
  | 'intention'
  /** column name */
  | 'name'
  /** column name */
  | 'period_id'
  /** column name */
  | 'season_id'
  /** column name */
  | 'start_week';

/** Boolean expression to filter rows from the table "training_periods". All fields are combined with a logical 'AND'. */
export type GeneratedTraining_Periods_Bool_Exp = {
  _and?: Array<GeneratedTraining_Periods_Bool_Exp> | null | undefined;
  _not?: GeneratedTraining_Periods_Bool_Exp | null | undefined;
  _or?: Array<GeneratedTraining_Periods_Bool_Exp> | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  name?: GeneratedString_Comparison_Exp | null | undefined;
  training_blocks?: GeneratedTraining_Blocks_Bool_Exp | null | undefined;
  training_blocks_aggregate?: GeneratedTraining_Blocks_Aggregate_Bool_Exp | null | undefined;
};

/** unique or primary key constraints on table "training_periods" */
export type GeneratedTraining_Periods_Constraint =
  /** unique or primary key constraint on columns "name" */
  | 'block_types_name_key'
  /** unique or primary key constraint on columns "id" */
  | 'block_types_pkey';

/** input type for inserting data into table "training_periods" */
export type GeneratedTraining_Periods_Insert_Input = {
  name?: string | null | undefined;
  training_blocks?: GeneratedTraining_Blocks_Arr_Rel_Insert_Input | null | undefined;
};

/** input type for inserting object relation for remote table "training_periods" */
export type GeneratedTraining_Periods_Obj_Rel_Insert_Input = {
  data: GeneratedTraining_Periods_Insert_Input;
  /** upsert condition */
  on_conflict?: GeneratedTraining_Periods_On_Conflict | null | undefined;
};

/** on_conflict condition type for table "training_periods" */
export type GeneratedTraining_Periods_On_Conflict = {
  constraint: GeneratedTraining_Periods_Constraint;
  update_columns?: Array<GeneratedTraining_Periods_Update_Column>;
  where?: GeneratedTraining_Periods_Bool_Exp | null | undefined;
};

/** update columns of table "training_periods" */
export type GeneratedTraining_Periods_Update_Column =
  /** column name */
  | 'name';

/** input type for inserting data into table "training_weeks" */
export type GeneratedTraining_Weeks_Insert_Input = {
  start_week?: unknown;
  /** B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal */
  week_type?: string | null | undefined;
};

/** input type for inserting data into table "week_notes" */
export type GeneratedWeek_Notes_Insert_Input = {
  note?: string | null | undefined;
  week?: string | null | undefined;
};

export type GeneratedWeek_Objectives_Aggregate_Bool_Exp = {
  bool_and?: GeneratedWeek_Objectives_Aggregate_Bool_Exp_Bool_And | null | undefined;
  bool_or?: GeneratedWeek_Objectives_Aggregate_Bool_Exp_Bool_Or | null | undefined;
  count?: GeneratedWeek_Objectives_Aggregate_Bool_Exp_Count | null | undefined;
};

export type GeneratedWeek_Objectives_Aggregate_Bool_Exp_Bool_And = {
  arguments: GeneratedWeek_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedWeek_Objectives_Bool_Exp | null | undefined;
  predicate: GeneratedBoolean_Comparison_Exp;
};

export type GeneratedWeek_Objectives_Aggregate_Bool_Exp_Bool_Or = {
  arguments: GeneratedWeek_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: boolean | null | undefined;
  filter?: GeneratedWeek_Objectives_Bool_Exp | null | undefined;
  predicate: GeneratedBoolean_Comparison_Exp;
};

export type GeneratedWeek_Objectives_Aggregate_Bool_Exp_Count = {
  arguments?: Array<GeneratedWeek_Objectives_Select_Column> | null | undefined;
  distinct?: boolean | null | undefined;
  filter?: GeneratedWeek_Objectives_Bool_Exp | null | undefined;
  predicate: GeneratedInt_Comparison_Exp;
};

/** input type for inserting array relation for remote table "week_objectives" */
export type GeneratedWeek_Objectives_Arr_Rel_Insert_Input = {
  data: Array<GeneratedWeek_Objectives_Insert_Input>;
  /** upsert condition */
  on_conflict?: GeneratedWeek_Objectives_On_Conflict | null | undefined;
};

/** Boolean expression to filter rows from the table "week_objectives". All fields are combined with a logical 'AND'. */
export type GeneratedWeek_Objectives_Bool_Exp = {
  _and?: Array<GeneratedWeek_Objectives_Bool_Exp> | null | undefined;
  _not?: GeneratedWeek_Objectives_Bool_Exp | null | undefined;
  _or?: Array<GeneratedWeek_Objectives_Bool_Exp> | null | undefined;
  id?: GeneratedBigint_Comparison_Exp | null | undefined;
  metric?: GeneratedString_Comparison_Exp | null | undefined;
  notes?: GeneratedString_Comparison_Exp | null | undefined;
  planner_managed?: GeneratedBoolean_Comparison_Exp | null | undefined;
  sport?: GeneratedString_Comparison_Exp | null | undefined;
  sportBySport?: GeneratedSports_Bool_Exp | null | undefined;
  target?: GeneratedNumeric_Comparison_Exp | null | undefined;
  week?: GeneratedString_Comparison_Exp | null | undefined;
};

/** unique or primary key constraints on table "week_objectives" */
export type GeneratedWeek_Objectives_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'week_objectives_pkey'
  /** unique or primary key constraint on columns "sport", "week", "planner_managed", "metric" */
  | 'week_objectives_planner_key';

/** input type for inserting data into table "week_objectives" */
export type GeneratedWeek_Objectives_Insert_Input = {
  metric?: string | null | undefined;
  notes?: string | null | undefined;
  planner_managed?: boolean | null | undefined;
  sport?: string | null | undefined;
  sportBySport?: GeneratedSports_Obj_Rel_Insert_Input | null | undefined;
  target?: unknown;
  week?: string | null | undefined;
};

/** on_conflict condition type for table "week_objectives" */
export type GeneratedWeek_Objectives_On_Conflict = {
  constraint: GeneratedWeek_Objectives_Constraint;
  update_columns?: Array<GeneratedWeek_Objectives_Update_Column>;
  where?: GeneratedWeek_Objectives_Bool_Exp | null | undefined;
};

/** select columns of table "week_objectives" */
export type GeneratedWeek_Objectives_Select_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'metric'
  /** column name */
  | 'notes'
  /** column name */
  | 'planner_managed'
  /** column name */
  | 'sport'
  /** column name */
  | 'target'
  /** column name */
  | 'week';

/** select "week_objectives_aggregate_bool_exp_bool_and_arguments_columns" columns of table "week_objectives" */
export type GeneratedWeek_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_And_Arguments_Columns =
  /** column name */
  | 'planner_managed';

/** select "week_objectives_aggregate_bool_exp_bool_or_arguments_columns" columns of table "week_objectives" */
export type GeneratedWeek_Objectives_Select_Column_Week_Objectives_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns =
  /** column name */
  | 'planner_managed';

/** input type for updating data in table "week_objectives" */
export type GeneratedWeek_Objectives_Set_Input = {
  metric?: string | null | undefined;
  notes?: string | null | undefined;
  planner_managed?: boolean | null | undefined;
  sport?: string | null | undefined;
  target?: unknown;
  week?: string | null | undefined;
};

/** update columns of table "week_objectives" */
export type GeneratedWeek_Objectives_Update_Column =
  /** column name */
  | 'metric'
  /** column name */
  | 'notes'
  /** column name */
  | 'planner_managed'
  /** column name */
  | 'sport'
  /** column name */
  | 'target'
  /** column name */
  | 'week';

export type GeneratedActivitiesSmokeQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedActivitiesSmokeQuery = { activities: Array<{ id: unknown, garmin_activity_id: unknown, name: string | null, activity_type: string | null, subtype: string | null, start_time: unknown, duration_s: unknown, distance_m: unknown }> };

export type GeneratedCalendarActivitiesQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedCalendarActivitiesQuery = { activities: Array<{ id: unknown, name: string | null, activity_type: string | null, subtype: string | null, start_time: unknown, duration_s: unknown, distance_m: unknown, elevation_gain_m: unknown, start_lat: unknown, start_lng: unknown, feeling: number | null, effort: number | null, caffeine: string | null, focus: string | null, shoe_id: unknown }> };

export type GeneratedActivityDetailQueryVariables = Exact<{
  id: unknown;
}>;


export type GeneratedActivityDetailQuery = { activities_by_pk: { id: unknown, garmin_activity_id: unknown, name: string | null, activity_type: string | null, subtype: string | null, start_time: unknown, duration_s: unknown, distance_m: unknown, elevation_gain_m: unknown, avg_hr: number | null, max_hr: number | null, calories: number | null, avg_speed_mps: unknown, avg_power_w: unknown, feeling: number | null, effort: number | null, food_during: Array<string> | null, food_after: Array<string> | null, caffeine: string | null, weather: string | null, notes: string | null, focus: string | null, hard_tries: number | null, strength_exercises: unknown, shoe_id: unknown, shoe: { id: unknown, name: string } | null, activity_streams: Array<{ payload: unknown }>, gap: { gap_ratio: number | null } | null } | null };

export type GeneratedUpdateActivityMutationVariables = Exact<{
  id: unknown;
  set: GeneratedActivities_Set_Input;
}>;


export type GeneratedUpdateActivityMutation = { update_activities_by_pk: { id: unknown, name: string | null, subtype: string | null, feeling: number | null, effort: number | null, food_during: Array<string> | null, food_after: Array<string> | null, caffeine: string | null, weather: string | null, notes: string | null, focus: string | null, hard_tries: number | null, strength_exercises: unknown, shoe_id: unknown, shoe: { id: unknown, name: string } | null } | null };

export type GeneratedFoodOptionsQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedFoodOptionsQuery = { food_options: Array<{ value: string | null }> };

export type GeneratedExercisesQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedExercisesQuery = { exercises: Array<{ id: unknown, name: string, categories: Array<string> }> };

export type GeneratedInsertExerciseMutationVariables = Exact<{
  name: string;
  categories: Array<string> | string;
}>;


export type GeneratedInsertExerciseMutation = { insert_exercises_one: { id: unknown, name: string, categories: Array<string> } | null };

export type GeneratedUpdateExerciseMutationVariables = Exact<{
  id: unknown;
  set: GeneratedExercises_Set_Input;
}>;


export type GeneratedUpdateExerciseMutation = { update_exercises_by_pk: { id: unknown, name: string, categories: Array<string> } | null };

export type GeneratedDeleteExerciseMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedDeleteExerciseMutation = { delete_exercises_by_pk: { id: unknown } | null };

export type GeneratedRacesQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedRacesQuery = { races: Array<{ id: unknown, date: unknown, name: string, priority?: string | null, distance_m: unknown, elevation_gain_m: unknown }> };

export type GeneratedInsertRaceMutationVariables = Exact<{
  object: GeneratedRaces_Insert_Input;
}>;


export type GeneratedInsertRaceMutation = { insert_races_one: { id: unknown } | null };

export type GeneratedUpdateRaceMutationVariables = Exact<{
  id: unknown;
  set: GeneratedRaces_Set_Input;
}>;


export type GeneratedUpdateRaceMutation = { update_races_by_pk: { id: unknown } | null };

export type GeneratedDeleteRaceMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedDeleteRaceMutation = { delete_races_by_pk: { id: unknown } | null };

export type GeneratedSportsQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedSportsQuery = { sports: Array<{ value: string, label: string }> };

export type GeneratedDayPlansQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedDayPlansQuery = { day_plans: Array<{ id: unknown, date: unknown, sport: string | null, note: string | null, source: string, effort: number | null, duration_min: number | null, distance_m: unknown, elevation_gain_m: unknown }> };

export type GeneratedInsertDayPlanMutationVariables = Exact<{
  object: GeneratedDay_Plans_Insert_Input;
}>;


export type GeneratedInsertDayPlanMutation = { insert_day_plans_one: { id: unknown } | null };

export type GeneratedUpdateDayPlanMutationVariables = Exact<{
  id: unknown;
  set: GeneratedDay_Plans_Set_Input;
}>;


export type GeneratedUpdateDayPlanMutation = { update_day_plans_by_pk: { id: unknown } | null };

export type GeneratedDeleteDayPlanMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedDeleteDayPlanMutation = { delete_day_plans_by_pk: { id: unknown } | null };

export type GeneratedWeekNotesQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedWeekNotesQuery = { week_notes: Array<{ week: string, note: string }> };

export type GeneratedUpsertWeekNoteMutationVariables = Exact<{
  object: GeneratedWeek_Notes_Insert_Input;
}>;


export type GeneratedUpsertWeekNoteMutation = { insert_week_notes_one: { week: string } | null };

export type GeneratedDeleteWeekNoteMutationVariables = Exact<{
  week: string;
}>;


export type GeneratedDeleteWeekNoteMutation = { delete_week_notes_by_pk: { week: string } | null };

export type GeneratedJournalKindsQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedJournalKindsQuery = { journal_kinds: Array<{ value: string, label: string, icon: string, color: string, has_severity: boolean }> };

export type GeneratedJournalEntriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedJournalEntriesQuery = { journal_entries: Array<{ id: unknown, kind: string, start_date: unknown, end_date: unknown, title: string, note: string | null, severity: unknown }> };

export type GeneratedInsertJournalEntryMutationVariables = Exact<{
  object: GeneratedJournal_Entries_Insert_Input;
}>;


export type GeneratedInsertJournalEntryMutation = { insert_journal_entries_one: { id: unknown } | null };

export type GeneratedUpdateJournalEntryMutationVariables = Exact<{
  id: unknown;
  set: GeneratedJournal_Entries_Set_Input;
}>;


export type GeneratedUpdateJournalEntryMutation = { update_journal_entries_by_pk: { id: unknown } | null };

export type GeneratedDeleteJournalEntryMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedDeleteJournalEntryMutation = { delete_journal_entries_by_pk: { id: unknown } | null };

export type GeneratedWeekObjectivesQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedWeekObjectivesQuery = { week_objectives: Array<{ id: unknown, week: string, sport: string | null, metric: string, target: unknown, notes: string | null, planner_managed: boolean | null }> };

export type GeneratedInsertWeekObjectiveMutationVariables = Exact<{
  object: GeneratedWeek_Objectives_Insert_Input;
}>;


export type GeneratedInsertWeekObjectiveMutation = { insert_week_objectives_one: { id: unknown } | null };

export type GeneratedUpdateWeekObjectiveMutationVariables = Exact<{
  id: unknown;
  set: GeneratedWeek_Objectives_Set_Input;
}>;


export type GeneratedUpdateWeekObjectiveMutation = { update_week_objectives_by_pk: { id: unknown } | null };

export type GeneratedDeleteWeekObjectiveMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedDeleteWeekObjectiveMutation = { delete_week_objectives_by_pk: { id: unknown } | null };

export type GeneratedPlannerQueryVariables = Exact<{ [key: string]: never; }>;


export type GeneratedPlannerQuery = { seasons: Array<{ id: unknown, name: string, start_week: unknown, end_week: unknown, training_blocks: Array<{ id: unknown, name: string, intention: string | null, start_week: unknown, end_week: unknown, period_id: unknown }> }>, training_periods: Array<{ id: unknown, name: string }>, training_weeks: Array<{ start_week: unknown, week_type: string }> };

export type GeneratedRemoveSeasonMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedRemoveSeasonMutation = { delete_seasons_by_pk: { id: unknown } | null };

export type GeneratedCreateSeasonMutationVariables = Exact<{
  season: GeneratedSeasons_Insert_Input;
}>;


export type GeneratedCreateSeasonMutation = { insert_seasons_one: { id: unknown } | null };

export type GeneratedSaveTrainingBlockMutationVariables = Exact<{
  create: boolean;
  block: GeneratedTraining_Blocks_Insert_Input;
  changes: GeneratedTraining_Blocks_Set_Input;
  id: unknown;
  weeks: Array<GeneratedTraining_Weeks_Insert_Input> | GeneratedTraining_Weeks_Insert_Input;
  clear: Array<unknown> | unknown;
  clearTargets: Array<GeneratedWeek_Objectives_Bool_Exp> | GeneratedWeek_Objectives_Bool_Exp;
  targets: Array<GeneratedWeek_Objectives_Insert_Input> | GeneratedWeek_Objectives_Insert_Input;
}>;


export type GeneratedSaveTrainingBlockMutation = { insert_training_blocks_one?: { id: unknown } | null, update_training_blocks_by_pk?: { id: unknown } | null, delete_training_weeks: { affected_rows: number } | null, insert_training_weeks: { affected_rows: number } | null, delete_week_objectives: { affected_rows: number } | null, insert_week_objectives: { affected_rows: number } | null };

export type GeneratedRemoveTrainingBlockMutationVariables = Exact<{
  id: unknown;
}>;


export type GeneratedRemoveTrainingBlockMutation = { delete_training_blocks_by_pk: { id: unknown } | null };



export const ActivitiesSmokeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ActivitiesSmoke"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"activities"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"start_time"},"value":{"kind":"EnumValue","value":"desc_nulls_last"}}]}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"25"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"garmin_activity_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"activity_type"}},{"kind":"Field","name":{"kind":"Name","value":"subtype"}},{"kind":"Field","name":{"kind":"Name","value":"start_time"}},{"kind":"Field","name":{"kind":"Name","value":"duration_s"}},{"kind":"Field","name":{"kind":"Name","value":"distance_m"}}]}}]}}]} as unknown as DocumentNode<GeneratedActivitiesSmokeQuery, GeneratedActivitiesSmokeQueryVariables>;
export const CalendarActivitiesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CalendarActivities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"activities"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"start_time"},"value":{"kind":"EnumValue","value":"desc_nulls_last"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"activity_type"}},{"kind":"Field","name":{"kind":"Name","value":"subtype"}},{"kind":"Field","name":{"kind":"Name","value":"start_time"}},{"kind":"Field","name":{"kind":"Name","value":"duration_s"}},{"kind":"Field","name":{"kind":"Name","value":"distance_m"}},{"kind":"Field","name":{"kind":"Name","value":"elevation_gain_m"}},{"kind":"Field","name":{"kind":"Name","value":"start_lat"}},{"kind":"Field","name":{"kind":"Name","value":"start_lng"}},{"kind":"Field","name":{"kind":"Name","value":"feeling"}},{"kind":"Field","name":{"kind":"Name","value":"effort"}},{"kind":"Field","name":{"kind":"Name","value":"caffeine"}},{"kind":"Field","name":{"kind":"Name","value":"focus"}},{"kind":"Field","name":{"kind":"Name","value":"shoe_id"}}]}}]}}]} as unknown as DocumentNode<GeneratedCalendarActivitiesQuery, GeneratedCalendarActivitiesQueryVariables>;
export const ActivityDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ActivityDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"activities_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"garmin_activity_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"activity_type"}},{"kind":"Field","name":{"kind":"Name","value":"subtype"}},{"kind":"Field","name":{"kind":"Name","value":"start_time"}},{"kind":"Field","name":{"kind":"Name","value":"duration_s"}},{"kind":"Field","name":{"kind":"Name","value":"distance_m"}},{"kind":"Field","name":{"kind":"Name","value":"elevation_gain_m"}},{"kind":"Field","name":{"kind":"Name","value":"avg_hr"}},{"kind":"Field","name":{"kind":"Name","value":"max_hr"}},{"kind":"Field","name":{"kind":"Name","value":"calories"}},{"kind":"Field","name":{"kind":"Name","value":"avg_speed_mps"}},{"kind":"Field","name":{"kind":"Name","value":"avg_power_w"}},{"kind":"Field","name":{"kind":"Name","value":"feeling"}},{"kind":"Field","name":{"kind":"Name","value":"effort"}},{"kind":"Field","name":{"kind":"Name","value":"food_during"}},{"kind":"Field","name":{"kind":"Name","value":"food_after"}},{"kind":"Field","name":{"kind":"Name","value":"caffeine"}},{"kind":"Field","name":{"kind":"Name","value":"weather"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"focus"}},{"kind":"Field","name":{"kind":"Name","value":"hard_tries"}},{"kind":"Field","name":{"kind":"Name","value":"strength_exercises"}},{"kind":"Field","name":{"kind":"Name","value":"shoe_id"}},{"kind":"Field","name":{"kind":"Name","value":"shoe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"activity_streams"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"payload"}}]}},{"kind":"Field","name":{"kind":"Name","value":"gap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"gap_ratio"}}]}}]}}]}}]} as unknown as DocumentNode<GeneratedActivityDetailQuery, GeneratedActivityDetailQueryVariables>;
export const UpdateActivityDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateActivity"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"set"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"activities_set_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"update_activities_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"set"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"subtype"}},{"kind":"Field","name":{"kind":"Name","value":"feeling"}},{"kind":"Field","name":{"kind":"Name","value":"effort"}},{"kind":"Field","name":{"kind":"Name","value":"food_during"}},{"kind":"Field","name":{"kind":"Name","value":"food_after"}},{"kind":"Field","name":{"kind":"Name","value":"caffeine"}},{"kind":"Field","name":{"kind":"Name","value":"weather"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"focus"}},{"kind":"Field","name":{"kind":"Name","value":"hard_tries"}},{"kind":"Field","name":{"kind":"Name","value":"strength_exercises"}},{"kind":"Field","name":{"kind":"Name","value":"shoe_id"}},{"kind":"Field","name":{"kind":"Name","value":"shoe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<GeneratedUpdateActivityMutation, GeneratedUpdateActivityMutationVariables>;
export const FoodOptionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FoodOptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"food_options"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"value"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]} as unknown as DocumentNode<GeneratedFoodOptionsQuery, GeneratedFoodOptionsQueryVariables>;
export const ExercisesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Exercises"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"exercises"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"categories"}}]}}]}}]} as unknown as DocumentNode<GeneratedExercisesQuery, GeneratedExercisesQueryVariables>;
export const InsertExerciseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InsertExercise"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"categories"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_exercises_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"categories"},"value":{"kind":"Variable","name":{"kind":"Name","value":"categories"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"categories"}}]}}]}}]} as unknown as DocumentNode<GeneratedInsertExerciseMutation, GeneratedInsertExerciseMutationVariables>;
export const UpdateExerciseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateExercise"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"set"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"exercises_set_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"update_exercises_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"set"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"categories"}}]}}]}}]} as unknown as DocumentNode<GeneratedUpdateExerciseMutation, GeneratedUpdateExerciseMutationVariables>;
export const DeleteExerciseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteExercise"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_exercises_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedDeleteExerciseMutation, GeneratedDeleteExerciseMutationVariables>;
export const RacesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Races"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"races"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"date"},"value":{"kind":"EnumValue","value":"desc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"distance_m"}},{"kind":"Field","name":{"kind":"Name","value":"elevation_gain_m"}}]}}]}}]} as unknown as DocumentNode<GeneratedRacesQuery, GeneratedRacesQueryVariables>;
export const InsertRaceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InsertRace"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"object"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"races_insert_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_races_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"object"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedInsertRaceMutation, GeneratedInsertRaceMutationVariables>;
export const UpdateRaceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateRace"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"set"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"races_set_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"update_races_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"set"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedUpdateRaceMutation, GeneratedUpdateRaceMutationVariables>;
export const DeleteRaceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteRace"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_races_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedDeleteRaceMutation, GeneratedDeleteRaceMutationVariables>;
export const SportsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Sports"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sports"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"sort_order"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"label"}}]}}]}}]} as unknown as DocumentNode<GeneratedSportsQuery, GeneratedSportsQueryVariables>;
export const DayPlansDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DayPlans"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"day_plans"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"date"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"sport"}},{"kind":"Field","name":{"kind":"Name","value":"note"}},{"kind":"Field","name":{"kind":"Name","value":"source"}},{"kind":"Field","name":{"kind":"Name","value":"effort"}},{"kind":"Field","name":{"kind":"Name","value":"duration_min"}},{"kind":"Field","name":{"kind":"Name","value":"distance_m"}},{"kind":"Field","name":{"kind":"Name","value":"elevation_gain_m"}}]}}]}}]} as unknown as DocumentNode<GeneratedDayPlansQuery, GeneratedDayPlansQueryVariables>;
export const InsertDayPlanDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InsertDayPlan"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"object"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"day_plans_insert_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_day_plans_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"object"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedInsertDayPlanMutation, GeneratedInsertDayPlanMutationVariables>;
export const UpdateDayPlanDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateDayPlan"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"set"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"day_plans_set_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"update_day_plans_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"set"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedUpdateDayPlanMutation, GeneratedUpdateDayPlanMutationVariables>;
export const DeleteDayPlanDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteDayPlan"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_day_plans_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedDeleteDayPlanMutation, GeneratedDeleteDayPlanMutationVariables>;
export const WeekNotesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"WeekNotes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"week_notes"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"week"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"week"}},{"kind":"Field","name":{"kind":"Name","value":"note"}}]}}]}}]} as unknown as DocumentNode<GeneratedWeekNotesQuery, GeneratedWeekNotesQueryVariables>;
export const UpsertWeekNoteDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpsertWeekNote"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"object"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"week_notes_insert_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_week_notes_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"object"}}},{"kind":"Argument","name":{"kind":"Name","value":"on_conflict"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"constraint"},"value":{"kind":"EnumValue","value":"week_notes_pkey"}},{"kind":"ObjectField","name":{"kind":"Name","value":"update_columns"},"value":{"kind":"ListValue","values":[{"kind":"EnumValue","value":"note"}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"week"}}]}}]}}]} as unknown as DocumentNode<GeneratedUpsertWeekNoteMutation, GeneratedUpsertWeekNoteMutationVariables>;
export const DeleteWeekNoteDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteWeekNote"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"week"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_week_notes_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"week"},"value":{"kind":"Variable","name":{"kind":"Name","value":"week"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"week"}}]}}]}}]} as unknown as DocumentNode<GeneratedDeleteWeekNoteMutation, GeneratedDeleteWeekNoteMutationVariables>;
export const JournalKindsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JournalKinds"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"journal_kinds"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"sort_order"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"icon"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"has_severity"}}]}}]}}]} as unknown as DocumentNode<GeneratedJournalKindsQuery, GeneratedJournalKindsQueryVariables>;
export const JournalEntriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"JournalEntries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"journal_entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"start_date"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"start_date"}},{"kind":"Field","name":{"kind":"Name","value":"end_date"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"note"}},{"kind":"Field","name":{"kind":"Name","value":"severity"}}]}}]}}]} as unknown as DocumentNode<GeneratedJournalEntriesQuery, GeneratedJournalEntriesQueryVariables>;
export const InsertJournalEntryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InsertJournalEntry"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"object"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"journal_entries_insert_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_journal_entries_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"object"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedInsertJournalEntryMutation, GeneratedInsertJournalEntryMutationVariables>;
export const UpdateJournalEntryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateJournalEntry"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"set"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"journal_entries_set_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"update_journal_entries_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"set"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedUpdateJournalEntryMutation, GeneratedUpdateJournalEntryMutationVariables>;
export const DeleteJournalEntryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteJournalEntry"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_journal_entries_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedDeleteJournalEntryMutation, GeneratedDeleteJournalEntryMutationVariables>;
export const WeekObjectivesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"WeekObjectives"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"week_objectives"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"week"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"week"}},{"kind":"Field","name":{"kind":"Name","value":"sport"}},{"kind":"Field","name":{"kind":"Name","value":"metric"}},{"kind":"Field","name":{"kind":"Name","value":"target"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"planner_managed"}}]}}]}}]} as unknown as DocumentNode<GeneratedWeekObjectivesQuery, GeneratedWeekObjectivesQueryVariables>;
export const InsertWeekObjectiveDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InsertWeekObjective"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"object"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"week_objectives_insert_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_week_objectives_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"object"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedInsertWeekObjectiveMutation, GeneratedInsertWeekObjectiveMutationVariables>;
export const UpdateWeekObjectiveDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateWeekObjective"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"set"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"week_objectives_set_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"update_week_objectives_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"set"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedUpdateWeekObjectiveMutation, GeneratedUpdateWeekObjectiveMutationVariables>;
export const DeleteWeekObjectiveDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteWeekObjective"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_week_objectives_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedDeleteWeekObjectiveMutation, GeneratedDeleteWeekObjectiveMutationVariables>;
export const PlannerDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Planner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seasons"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ListValue","values":[{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"start_week"},"value":{"kind":"EnumValue","value":"asc"}}]},{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"EnumValue","value":"asc"}}]}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"start_week"}},{"kind":"Field","name":{"kind":"Name","value":"end_week"}},{"kind":"Field","name":{"kind":"Name","value":"training_blocks"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"start_week"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"intention"}},{"kind":"Field","name":{"kind":"Name","value":"start_week"}},{"kind":"Field","name":{"kind":"Name","value":"end_week"}},{"kind":"Field","name":{"kind":"Name","value":"period_id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"training_periods"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order_by"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"EnumValue","value":"asc"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"training_weeks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"start_week"}},{"kind":"Field","name":{"kind":"Name","value":"week_type"}}]}}]}}]} as unknown as DocumentNode<GeneratedPlannerQuery, GeneratedPlannerQueryVariables>;
export const RemoveSeasonDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveSeason"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_seasons_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedRemoveSeasonMutation, GeneratedRemoveSeasonMutationVariables>;
export const CreateSeasonDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSeason"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"season"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"seasons_insert_input"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_seasons_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"season"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedCreateSeasonMutation, GeneratedCreateSeasonMutationVariables>;
export const SaveTrainingBlockDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SaveTrainingBlock"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"create"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"block"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"training_blocks_insert_input"}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"changes"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"training_blocks_set_input"}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"weeks"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"training_weeks_insert_input"}}}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clear"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"date"}}}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clearTargets"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"week_objectives_bool_exp"}}}}},"directives":[]},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"targets"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"week_objectives_insert_input"}}}}},"directives":[]}],"directives":[],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"insert_training_blocks_one"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"object"},"value":{"kind":"Variable","name":{"kind":"Name","value":"block"}}}],"directives":[{"kind":"Directive","name":{"kind":"Name","value":"include"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"if"},"value":{"kind":"Variable","name":{"kind":"Name","value":"create"}}}]}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"},"arguments":[],"directives":[]}]}},{"kind":"Field","name":{"kind":"Name","value":"update_training_blocks_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pk_columns"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"_set"},"value":{"kind":"Variable","name":{"kind":"Name","value":"changes"}}}],"directives":[{"kind":"Directive","name":{"kind":"Name","value":"skip"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"if"},"value":{"kind":"Variable","name":{"kind":"Name","value":"create"}}}]}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"},"arguments":[],"directives":[]}]}},{"kind":"Field","name":{"kind":"Name","value":"delete_training_weeks"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"start_week"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"_in"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clear"}}}]}}]}}],"directives":[],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"affected_rows"},"arguments":[],"directives":[]}]}},{"kind":"Field","name":{"kind":"Name","value":"insert_training_weeks"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"objects"},"value":{"kind":"Variable","name":{"kind":"Name","value":"weeks"}}},{"kind":"Argument","name":{"kind":"Name","value":"on_conflict"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"constraint"},"value":{"kind":"EnumValue","value":"training_weeks_pkey"}},{"kind":"ObjectField","name":{"kind":"Name","value":"update_columns"},"value":{"kind":"ListValue","values":[{"kind":"EnumValue","value":"week_type"}]}}]}}],"directives":[],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"affected_rows"},"arguments":[],"directives":[]}]}},{"kind":"Field","name":{"kind":"Name","value":"delete_week_objectives"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"planner_managed"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"_eq"},"value":{"kind":"BooleanValue","value":true}}]}},{"kind":"ObjectField","name":{"kind":"Name","value":"_or"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clearTargets"}}}]}}],"directives":[],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"affected_rows"},"arguments":[],"directives":[]}]}},{"kind":"Field","name":{"kind":"Name","value":"insert_week_objectives"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"objects"},"value":{"kind":"Variable","name":{"kind":"Name","value":"targets"}}},{"kind":"Argument","name":{"kind":"Name","value":"on_conflict"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"constraint"},"value":{"kind":"EnumValue","value":"week_objectives_planner_key"}},{"kind":"ObjectField","name":{"kind":"Name","value":"update_columns"},"value":{"kind":"ListValue","values":[{"kind":"EnumValue","value":"target"}]}}]}}],"directives":[],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"affected_rows"},"arguments":[],"directives":[]}]}}]}}]} as unknown as DocumentNode<GeneratedSaveTrainingBlockMutation, GeneratedSaveTrainingBlockMutationVariables>;
export const RemoveTrainingBlockDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveTrainingBlock"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"bigint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"delete_training_blocks_by_pk"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GeneratedRemoveTrainingBlockMutation, GeneratedRemoveTrainingBlockMutationVariables>;
