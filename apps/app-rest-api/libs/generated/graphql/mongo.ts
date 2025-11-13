import { GraphQLClient } from 'graphql-request';
import { GraphQLClientRequestHeaders } from 'graphql-request/build/cjs/types';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string | number; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
  Long: { input: any; output: any; }
  ObjectId: { input: any; output: any; }
};

export type DeleteManyPayload = {
  __typename?: 'DeleteManyPayload';
  deletedCount: Scalars['Int']['output'];
};

export type EthAuthSet = {
  __typename?: 'EthAuthSet';
  _id?: Maybe<Scalars['ObjectId']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  setId?: Maybe<Scalars['Long']['output']>;
  setValue?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type EthAuthSetInsertInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  setId?: InputMaybe<Scalars['Long']['input']>;
  setValue?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EthAuthSetQueryInput = {
  AND?: InputMaybe<Array<EthAuthSetQueryInput>>;
  OR?: InputMaybe<Array<EthAuthSetQueryInput>>;
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_exists?: InputMaybe<Scalars['Boolean']['input']>;
  _id_gt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_gte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_in?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  _id_lt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_lte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_ne?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_nin?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  createdAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  setId?: InputMaybe<Scalars['Long']['input']>;
  setId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  setId_gt?: InputMaybe<Scalars['Long']['input']>;
  setId_gte?: InputMaybe<Scalars['Long']['input']>;
  setId_in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  setId_lt?: InputMaybe<Scalars['Long']['input']>;
  setId_lte?: InputMaybe<Scalars['Long']['input']>;
  setId_ne?: InputMaybe<Scalars['Long']['input']>;
  setId_nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  setValue?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  setValue_exists?: InputMaybe<Scalars['Boolean']['input']>;
  setValue_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  setValue_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  updatedAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
};

export enum EthAuthSetSortByInput {
  CreatedatAsc = 'CREATEDAT_ASC',
  CreatedatDesc = 'CREATEDAT_DESC',
  SetidAsc = 'SETID_ASC',
  SetidDesc = 'SETID_DESC',
  UpdatedatAsc = 'UPDATEDAT_ASC',
  UpdatedatDesc = 'UPDATEDAT_DESC',
  IdAsc = '_ID_ASC',
  IdDesc = '_ID_DESC'
}

export type EthAuthSetUpdateInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_unset?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  setId?: InputMaybe<Scalars['Long']['input']>;
  setId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  setValue?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  setValue_unset?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthDeposit = {
  __typename?: 'EthDeposit';
  _id?: Maybe<Scalars['ObjectId']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  erc20Value?: Maybe<EthDepositErc20Value>;
  erc721Value?: Maybe<Array<Maybe<EthDepositErc721Value>>>;
  ethHash?: Maybe<Scalars['String']['output']>;
  ethValue?: Maybe<EthDepositEthValue>;
  extrinsicId?: Maybe<Scalars['String']['output']>;
  from?: Maybe<Scalars['String']['output']>;
  messageData?: Maybe<Scalars['String']['output']>;
  messageFee?: Maybe<Scalars['String']['output']>;
  messageId?: Maybe<Scalars['Long']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  to?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type EthDepositErc20Value = {
  __typename?: 'EthDepositErc20Value';
  amount?: Maybe<Scalars['String']['output']>;
  tokenAddress?: Maybe<Scalars['String']['output']>;
};

export type EthDepositErc20ValueInsertInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
};

export type EthDepositErc20ValueQueryInput = {
  AND?: InputMaybe<Array<EthDepositErc20ValueQueryInput>>;
  OR?: InputMaybe<Array<EthDepositErc20ValueQueryInput>>;
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  amount_gt?: InputMaybe<Scalars['String']['input']>;
  amount_gte?: InputMaybe<Scalars['String']['input']>;
  amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  amount_lt?: InputMaybe<Scalars['String']['input']>;
  amount_lte?: InputMaybe<Scalars['String']['input']>;
  amount_ne?: InputMaybe<Scalars['String']['input']>;
  amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress_gt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_gte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress_lt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_lte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_ne?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthDepositErc20ValueUpdateInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthDepositErc721Value = {
  __typename?: 'EthDepositErc721Value';
  tokenAddress?: Maybe<Scalars['String']['output']>;
  tokenIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type EthDepositErc721ValueInsertInput = {
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthDepositErc721ValueQueryInput = {
  AND?: InputMaybe<Array<EthDepositErc721ValueQueryInput>>;
  OR?: InputMaybe<Array<EthDepositErc721ValueQueryInput>>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress_gt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_gte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress_lt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_lte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_ne?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenIds_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthDepositErc721ValueUpdateInput = {
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthDepositEthValue = {
  __typename?: 'EthDepositEthValue';
  amount?: Maybe<Scalars['String']['output']>;
  tokenAddress?: Maybe<Scalars['String']['output']>;
};

export type EthDepositEthValueInsertInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
};

export type EthDepositEthValueQueryInput = {
  AND?: InputMaybe<Array<EthDepositEthValueQueryInput>>;
  OR?: InputMaybe<Array<EthDepositEthValueQueryInput>>;
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  amount_gt?: InputMaybe<Scalars['String']['input']>;
  amount_gte?: InputMaybe<Scalars['String']['input']>;
  amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  amount_lt?: InputMaybe<Scalars['String']['input']>;
  amount_lte?: InputMaybe<Scalars['String']['input']>;
  amount_ne?: InputMaybe<Scalars['String']['input']>;
  amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress_gt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_gte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress_lt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_lte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_ne?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthDepositEthValueUpdateInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthDepositInsertInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  erc20Value?: InputMaybe<EthDepositErc20ValueInsertInput>;
  erc721Value?: InputMaybe<Array<InputMaybe<EthDepositErc721ValueInsertInput>>>;
  ethHash?: InputMaybe<Scalars['String']['input']>;
  ethValue?: InputMaybe<EthDepositEthValueInsertInput>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  messageData?: InputMaybe<Scalars['String']['input']>;
  messageFee?: InputMaybe<Scalars['String']['input']>;
  messageId?: InputMaybe<Scalars['Long']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EthDepositQueryInput = {
  AND?: InputMaybe<Array<EthDepositQueryInput>>;
  OR?: InputMaybe<Array<EthDepositQueryInput>>;
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_exists?: InputMaybe<Scalars['Boolean']['input']>;
  _id_gt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_gte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_in?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  _id_lt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_lte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_ne?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_nin?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  createdAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  erc20Value?: InputMaybe<EthDepositErc20ValueQueryInput>;
  erc20Value_exists?: InputMaybe<Scalars['Boolean']['input']>;
  erc721Value?: InputMaybe<Array<InputMaybe<EthDepositErc721ValueQueryInput>>>;
  erc721Value_exists?: InputMaybe<Scalars['Boolean']['input']>;
  erc721Value_in?: InputMaybe<Array<InputMaybe<EthDepositErc721ValueQueryInput>>>;
  erc721Value_nin?: InputMaybe<Array<InputMaybe<EthDepositErc721ValueQueryInput>>>;
  ethHash?: InputMaybe<Scalars['String']['input']>;
  ethHash_exists?: InputMaybe<Scalars['Boolean']['input']>;
  ethHash_gt?: InputMaybe<Scalars['String']['input']>;
  ethHash_gte?: InputMaybe<Scalars['String']['input']>;
  ethHash_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ethHash_lt?: InputMaybe<Scalars['String']['input']>;
  ethHash_lte?: InputMaybe<Scalars['String']['input']>;
  ethHash_ne?: InputMaybe<Scalars['String']['input']>;
  ethHash_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ethValue?: InputMaybe<EthDepositEthValueQueryInput>;
  ethValue_exists?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId_gt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_gte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  extrinsicId_lt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_lte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_ne?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_exists?: InputMaybe<Scalars['Boolean']['input']>;
  from_gt?: InputMaybe<Scalars['String']['input']>;
  from_gte?: InputMaybe<Scalars['String']['input']>;
  from_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from_lt?: InputMaybe<Scalars['String']['input']>;
  from_lte?: InputMaybe<Scalars['String']['input']>;
  from_ne?: InputMaybe<Scalars['String']['input']>;
  from_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  messageData?: InputMaybe<Scalars['String']['input']>;
  messageData_exists?: InputMaybe<Scalars['Boolean']['input']>;
  messageData_gt?: InputMaybe<Scalars['String']['input']>;
  messageData_gte?: InputMaybe<Scalars['String']['input']>;
  messageData_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  messageData_lt?: InputMaybe<Scalars['String']['input']>;
  messageData_lte?: InputMaybe<Scalars['String']['input']>;
  messageData_ne?: InputMaybe<Scalars['String']['input']>;
  messageData_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  messageFee?: InputMaybe<Scalars['String']['input']>;
  messageFee_exists?: InputMaybe<Scalars['Boolean']['input']>;
  messageFee_gt?: InputMaybe<Scalars['String']['input']>;
  messageFee_gte?: InputMaybe<Scalars['String']['input']>;
  messageFee_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  messageFee_lt?: InputMaybe<Scalars['String']['input']>;
  messageFee_lte?: InputMaybe<Scalars['String']['input']>;
  messageFee_ne?: InputMaybe<Scalars['String']['input']>;
  messageFee_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  messageId?: InputMaybe<Scalars['Long']['input']>;
  messageId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  messageId_gt?: InputMaybe<Scalars['Long']['input']>;
  messageId_gte?: InputMaybe<Scalars['Long']['input']>;
  messageId_in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  messageId_lt?: InputMaybe<Scalars['Long']['input']>;
  messageId_lte?: InputMaybe<Scalars['Long']['input']>;
  messageId_ne?: InputMaybe<Scalars['Long']['input']>;
  messageId_nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_exists?: InputMaybe<Scalars['Boolean']['input']>;
  status_gt?: InputMaybe<Scalars['String']['input']>;
  status_gte?: InputMaybe<Scalars['String']['input']>;
  status_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status_lt?: InputMaybe<Scalars['String']['input']>;
  status_lte?: InputMaybe<Scalars['String']['input']>;
  status_ne?: InputMaybe<Scalars['String']['input']>;
  status_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_exists?: InputMaybe<Scalars['Boolean']['input']>;
  to_gt?: InputMaybe<Scalars['String']['input']>;
  to_gte?: InputMaybe<Scalars['String']['input']>;
  to_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to_lt?: InputMaybe<Scalars['String']['input']>;
  to_lte?: InputMaybe<Scalars['String']['input']>;
  to_ne?: InputMaybe<Scalars['String']['input']>;
  to_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  updatedAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
};

export enum EthDepositSortByInput {
  CreatedatAsc = 'CREATEDAT_ASC',
  CreatedatDesc = 'CREATEDAT_DESC',
  EthhashAsc = 'ETHHASH_ASC',
  EthhashDesc = 'ETHHASH_DESC',
  ExtrinsicidAsc = 'EXTRINSICID_ASC',
  ExtrinsicidDesc = 'EXTRINSICID_DESC',
  FromAsc = 'FROM_ASC',
  FromDesc = 'FROM_DESC',
  MessagedataAsc = 'MESSAGEDATA_ASC',
  MessagedataDesc = 'MESSAGEDATA_DESC',
  MessagefeeAsc = 'MESSAGEFEE_ASC',
  MessagefeeDesc = 'MESSAGEFEE_DESC',
  MessageidAsc = 'MESSAGEID_ASC',
  MessageidDesc = 'MESSAGEID_DESC',
  StatusAsc = 'STATUS_ASC',
  StatusDesc = 'STATUS_DESC',
  ToAsc = 'TO_ASC',
  ToDesc = 'TO_DESC',
  UpdatedatAsc = 'UPDATEDAT_ASC',
  UpdatedatDesc = 'UPDATEDAT_DESC',
  IdAsc = '_ID_ASC',
  IdDesc = '_ID_DESC'
}

export type EthDepositUpdateInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_unset?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  erc20Value?: InputMaybe<EthDepositErc20ValueUpdateInput>;
  erc20Value_unset?: InputMaybe<Scalars['Boolean']['input']>;
  erc721Value?: InputMaybe<Array<InputMaybe<EthDepositErc721ValueUpdateInput>>>;
  erc721Value_unset?: InputMaybe<Scalars['Boolean']['input']>;
  ethHash?: InputMaybe<Scalars['String']['input']>;
  ethHash_unset?: InputMaybe<Scalars['Boolean']['input']>;
  ethValue?: InputMaybe<EthDepositEthValueUpdateInput>;
  ethValue_unset?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_unset?: InputMaybe<Scalars['Boolean']['input']>;
  messageData?: InputMaybe<Scalars['String']['input']>;
  messageData_unset?: InputMaybe<Scalars['Boolean']['input']>;
  messageFee?: InputMaybe<Scalars['String']['input']>;
  messageFee_unset?: InputMaybe<Scalars['Boolean']['input']>;
  messageId?: InputMaybe<Scalars['Long']['input']>;
  messageId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_unset?: InputMaybe<Scalars['Boolean']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_unset?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthWithdrawal = {
  __typename?: 'EthWithdrawal';
  _id?: Maybe<Scalars['ObjectId']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  erc20Value?: Maybe<EthWithdrawalErc20Value>;
  erc721Value?: Maybe<Array<Maybe<EthWithdrawalErc721Value>>>;
  ethHash?: Maybe<Scalars['String']['output']>;
  ethValue?: Maybe<EthWithdrawalEthValue>;
  eventAuthSetId?: Maybe<EthAuthSet>;
  eventId?: Maybe<Scalars['Long']['output']>;
  eventInfo?: Maybe<EthWithdrawalEventInfo>;
  eventSignature?: Maybe<EthWithdrawalEventSignature>;
  extrinsicId?: Maybe<Scalars['String']['output']>;
  from?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  to?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type EthWithdrawalErc20Value = {
  __typename?: 'EthWithdrawalErc20Value';
  amount?: Maybe<Scalars['String']['output']>;
  tokenAddress?: Maybe<Scalars['String']['output']>;
};

export type EthWithdrawalErc20ValueInsertInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
};

export type EthWithdrawalErc20ValueQueryInput = {
  AND?: InputMaybe<Array<EthWithdrawalErc20ValueQueryInput>>;
  OR?: InputMaybe<Array<EthWithdrawalErc20ValueQueryInput>>;
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  amount_gt?: InputMaybe<Scalars['String']['input']>;
  amount_gte?: InputMaybe<Scalars['String']['input']>;
  amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  amount_lt?: InputMaybe<Scalars['String']['input']>;
  amount_lte?: InputMaybe<Scalars['String']['input']>;
  amount_ne?: InputMaybe<Scalars['String']['input']>;
  amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress_gt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_gte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress_lt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_lte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_ne?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthWithdrawalErc20ValueUpdateInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthWithdrawalErc721Value = {
  __typename?: 'EthWithdrawalErc721Value';
  tokenAddress?: Maybe<Scalars['String']['output']>;
  tokenIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type EthWithdrawalErc721ValueInsertInput = {
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthWithdrawalErc721ValueQueryInput = {
  AND?: InputMaybe<Array<EthWithdrawalErc721ValueQueryInput>>;
  OR?: InputMaybe<Array<EthWithdrawalErc721ValueQueryInput>>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress_gt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_gte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress_lt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_lte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_ne?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenIds_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthWithdrawalErc721ValueUpdateInput = {
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenIds_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthWithdrawalEthValue = {
  __typename?: 'EthWithdrawalEthValue';
  amount?: Maybe<Scalars['String']['output']>;
  tokenAddress?: Maybe<Scalars['String']['output']>;
};

export type EthWithdrawalEthValueInsertInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
};

export type EthWithdrawalEthValueQueryInput = {
  AND?: InputMaybe<Array<EthWithdrawalEthValueQueryInput>>;
  OR?: InputMaybe<Array<EthWithdrawalEthValueQueryInput>>;
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  amount_gt?: InputMaybe<Scalars['String']['input']>;
  amount_gte?: InputMaybe<Scalars['String']['input']>;
  amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  amount_lt?: InputMaybe<Scalars['String']['input']>;
  amount_lte?: InputMaybe<Scalars['String']['input']>;
  amount_ne?: InputMaybe<Scalars['String']['input']>;
  amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress_gt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_gte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenAddress_lt?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_lte?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_ne?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthWithdrawalEthValueUpdateInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAddress_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthWithdrawalEventAuthSetIdRelationInput = {
  create?: InputMaybe<EthAuthSetInsertInput>;
  link?: InputMaybe<Scalars['Long']['input']>;
};

export type EthWithdrawalEventInfo = {
  __typename?: 'EthWithdrawalEventInfo';
  destination?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Scalars['String']['output']>;
};

export type EthWithdrawalEventInfoInsertInput = {
  destination?: InputMaybe<Scalars['String']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
};

export type EthWithdrawalEventInfoQueryInput = {
  AND?: InputMaybe<Array<EthWithdrawalEventInfoQueryInput>>;
  OR?: InputMaybe<Array<EthWithdrawalEventInfoQueryInput>>;
  destination?: InputMaybe<Scalars['String']['input']>;
  destination_exists?: InputMaybe<Scalars['Boolean']['input']>;
  destination_gt?: InputMaybe<Scalars['String']['input']>;
  destination_gte?: InputMaybe<Scalars['String']['input']>;
  destination_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  destination_lt?: InputMaybe<Scalars['String']['input']>;
  destination_lte?: InputMaybe<Scalars['String']['input']>;
  destination_ne?: InputMaybe<Scalars['String']['input']>;
  destination_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  message?: InputMaybe<Scalars['String']['input']>;
  message_exists?: InputMaybe<Scalars['Boolean']['input']>;
  message_gt?: InputMaybe<Scalars['String']['input']>;
  message_gte?: InputMaybe<Scalars['String']['input']>;
  message_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  message_lt?: InputMaybe<Scalars['String']['input']>;
  message_lte?: InputMaybe<Scalars['String']['input']>;
  message_ne?: InputMaybe<Scalars['String']['input']>;
  message_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  source?: InputMaybe<Scalars['String']['input']>;
  source_exists?: InputMaybe<Scalars['Boolean']['input']>;
  source_gt?: InputMaybe<Scalars['String']['input']>;
  source_gte?: InputMaybe<Scalars['String']['input']>;
  source_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  source_lt?: InputMaybe<Scalars['String']['input']>;
  source_lte?: InputMaybe<Scalars['String']['input']>;
  source_ne?: InputMaybe<Scalars['String']['input']>;
  source_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type EthWithdrawalEventInfoUpdateInput = {
  destination?: InputMaybe<Scalars['String']['input']>;
  destination_unset?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  message_unset?: InputMaybe<Scalars['Boolean']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  source_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthWithdrawalEventSignature = {
  __typename?: 'EthWithdrawalEventSignature';
  r?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  s?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  v?: Maybe<Array<Maybe<Scalars['Long']['output']>>>;
};

export type EthWithdrawalEventSignatureInsertInput = {
  r?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  s?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  v?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
};

export type EthWithdrawalEventSignatureQueryInput = {
  AND?: InputMaybe<Array<EthWithdrawalEventSignatureQueryInput>>;
  OR?: InputMaybe<Array<EthWithdrawalEventSignatureQueryInput>>;
  r?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  r_exists?: InputMaybe<Scalars['Boolean']['input']>;
  r_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  r_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  s?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  s_exists?: InputMaybe<Scalars['Boolean']['input']>;
  s_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  s_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  v?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  v_exists?: InputMaybe<Scalars['Boolean']['input']>;
  v_in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  v_nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
};

export type EthWithdrawalEventSignatureUpdateInput = {
  r?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  r_unset?: InputMaybe<Scalars['Boolean']['input']>;
  s?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  s_unset?: InputMaybe<Scalars['Boolean']['input']>;
  v?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  v_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EthWithdrawalInsertInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  erc20Value?: InputMaybe<EthWithdrawalErc20ValueInsertInput>;
  erc721Value?: InputMaybe<Array<InputMaybe<EthWithdrawalErc721ValueInsertInput>>>;
  ethHash?: InputMaybe<Scalars['String']['input']>;
  ethValue?: InputMaybe<EthWithdrawalEthValueInsertInput>;
  eventAuthSetId?: InputMaybe<EthWithdrawalEventAuthSetIdRelationInput>;
  eventId?: InputMaybe<Scalars['Long']['input']>;
  eventInfo?: InputMaybe<EthWithdrawalEventInfoInsertInput>;
  eventSignature?: InputMaybe<EthWithdrawalEventSignatureInsertInput>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EthWithdrawalQueryInput = {
  AND?: InputMaybe<Array<EthWithdrawalQueryInput>>;
  OR?: InputMaybe<Array<EthWithdrawalQueryInput>>;
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_exists?: InputMaybe<Scalars['Boolean']['input']>;
  _id_gt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_gte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_in?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  _id_lt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_lte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_ne?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_nin?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  createdAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  erc20Value?: InputMaybe<EthWithdrawalErc20ValueQueryInput>;
  erc20Value_exists?: InputMaybe<Scalars['Boolean']['input']>;
  erc721Value?: InputMaybe<Array<InputMaybe<EthWithdrawalErc721ValueQueryInput>>>;
  erc721Value_exists?: InputMaybe<Scalars['Boolean']['input']>;
  erc721Value_in?: InputMaybe<Array<InputMaybe<EthWithdrawalErc721ValueQueryInput>>>;
  erc721Value_nin?: InputMaybe<Array<InputMaybe<EthWithdrawalErc721ValueQueryInput>>>;
  ethHash?: InputMaybe<Scalars['String']['input']>;
  ethHash_exists?: InputMaybe<Scalars['Boolean']['input']>;
  ethHash_gt?: InputMaybe<Scalars['String']['input']>;
  ethHash_gte?: InputMaybe<Scalars['String']['input']>;
  ethHash_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ethHash_lt?: InputMaybe<Scalars['String']['input']>;
  ethHash_lte?: InputMaybe<Scalars['String']['input']>;
  ethHash_ne?: InputMaybe<Scalars['String']['input']>;
  ethHash_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ethValue?: InputMaybe<EthWithdrawalEthValueQueryInput>;
  ethValue_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventAuthSetId?: InputMaybe<EthAuthSetQueryInput>;
  eventAuthSetId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventId?: InputMaybe<Scalars['Long']['input']>;
  eventId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventId_gt?: InputMaybe<Scalars['Long']['input']>;
  eventId_gte?: InputMaybe<Scalars['Long']['input']>;
  eventId_in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  eventId_lt?: InputMaybe<Scalars['Long']['input']>;
  eventId_lte?: InputMaybe<Scalars['Long']['input']>;
  eventId_ne?: InputMaybe<Scalars['Long']['input']>;
  eventId_nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  eventInfo?: InputMaybe<EthWithdrawalEventInfoQueryInput>;
  eventInfo_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventSignature?: InputMaybe<EthWithdrawalEventSignatureQueryInput>;
  eventSignature_exists?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId_gt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_gte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  extrinsicId_lt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_lte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_ne?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_exists?: InputMaybe<Scalars['Boolean']['input']>;
  from_gt?: InputMaybe<Scalars['String']['input']>;
  from_gte?: InputMaybe<Scalars['String']['input']>;
  from_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from_lt?: InputMaybe<Scalars['String']['input']>;
  from_lte?: InputMaybe<Scalars['String']['input']>;
  from_ne?: InputMaybe<Scalars['String']['input']>;
  from_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_exists?: InputMaybe<Scalars['Boolean']['input']>;
  status_gt?: InputMaybe<Scalars['String']['input']>;
  status_gte?: InputMaybe<Scalars['String']['input']>;
  status_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status_lt?: InputMaybe<Scalars['String']['input']>;
  status_lte?: InputMaybe<Scalars['String']['input']>;
  status_ne?: InputMaybe<Scalars['String']['input']>;
  status_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_exists?: InputMaybe<Scalars['Boolean']['input']>;
  to_gt?: InputMaybe<Scalars['String']['input']>;
  to_gte?: InputMaybe<Scalars['String']['input']>;
  to_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to_lt?: InputMaybe<Scalars['String']['input']>;
  to_lte?: InputMaybe<Scalars['String']['input']>;
  to_ne?: InputMaybe<Scalars['String']['input']>;
  to_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  updatedAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
};

export enum EthWithdrawalSortByInput {
  CreatedatAsc = 'CREATEDAT_ASC',
  CreatedatDesc = 'CREATEDAT_DESC',
  EthhashAsc = 'ETHHASH_ASC',
  EthhashDesc = 'ETHHASH_DESC',
  EventauthsetidAsc = 'EVENTAUTHSETID_ASC',
  EventauthsetidDesc = 'EVENTAUTHSETID_DESC',
  EventidAsc = 'EVENTID_ASC',
  EventidDesc = 'EVENTID_DESC',
  ExtrinsicidAsc = 'EXTRINSICID_ASC',
  ExtrinsicidDesc = 'EXTRINSICID_DESC',
  FromAsc = 'FROM_ASC',
  FromDesc = 'FROM_DESC',
  StatusAsc = 'STATUS_ASC',
  StatusDesc = 'STATUS_DESC',
  ToAsc = 'TO_ASC',
  ToDesc = 'TO_DESC',
  UpdatedatAsc = 'UPDATEDAT_ASC',
  UpdatedatDesc = 'UPDATEDAT_DESC',
  IdAsc = '_ID_ASC',
  IdDesc = '_ID_DESC'
}

export type EthWithdrawalUpdateInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_unset?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  erc20Value?: InputMaybe<EthWithdrawalErc20ValueUpdateInput>;
  erc20Value_unset?: InputMaybe<Scalars['Boolean']['input']>;
  erc721Value?: InputMaybe<Array<InputMaybe<EthWithdrawalErc721ValueUpdateInput>>>;
  erc721Value_unset?: InputMaybe<Scalars['Boolean']['input']>;
  ethHash?: InputMaybe<Scalars['String']['input']>;
  ethHash_unset?: InputMaybe<Scalars['Boolean']['input']>;
  ethValue?: InputMaybe<EthWithdrawalEthValueUpdateInput>;
  ethValue_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventAuthSetId?: InputMaybe<EthWithdrawalEventAuthSetIdRelationInput>;
  eventAuthSetId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventId?: InputMaybe<Scalars['Long']['input']>;
  eventId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventInfo?: InputMaybe<EthWithdrawalEventInfoUpdateInput>;
  eventInfo_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventSignature?: InputMaybe<EthWithdrawalEventSignatureUpdateInput>;
  eventSignature_unset?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_unset?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_unset?: InputMaybe<Scalars['Boolean']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_unset?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type InsertManyPayload = {
  __typename?: 'InsertManyPayload';
  insertedIds: Array<Maybe<Scalars['ObjectId']['output']>>;
};

export type Mutation = {
  __typename?: 'Mutation';
  deleteManyEthAuthSets?: Maybe<DeleteManyPayload>;
  deleteManyEthDeposits?: Maybe<DeleteManyPayload>;
  deleteManyEthWithdrawals?: Maybe<DeleteManyPayload>;
  deleteManyXrplDeposits?: Maybe<DeleteManyPayload>;
  deleteManyXrplWithdrawals?: Maybe<DeleteManyPayload>;
  deleteOneEthAuthSet?: Maybe<EthAuthSet>;
  deleteOneEthDeposit?: Maybe<EthDeposit>;
  deleteOneEthWithdrawal?: Maybe<EthWithdrawal>;
  deleteOneXrplDeposit?: Maybe<XrplDeposit>;
  deleteOneXrplWithdrawal?: Maybe<XrplWithdrawal>;
  insertManyEthAuthSets?: Maybe<InsertManyPayload>;
  insertManyEthDeposits?: Maybe<InsertManyPayload>;
  insertManyEthWithdrawals?: Maybe<InsertManyPayload>;
  insertManyXrplDeposits?: Maybe<InsertManyPayload>;
  insertManyXrplWithdrawals?: Maybe<InsertManyPayload>;
  insertOneEthAuthSet?: Maybe<EthAuthSet>;
  insertOneEthDeposit?: Maybe<EthDeposit>;
  insertOneEthWithdrawal?: Maybe<EthWithdrawal>;
  insertOneXrplDeposit?: Maybe<XrplDeposit>;
  insertOneXrplWithdrawal?: Maybe<XrplWithdrawal>;
  replaceOneEthAuthSet?: Maybe<EthAuthSet>;
  replaceOneEthDeposit?: Maybe<EthDeposit>;
  replaceOneEthWithdrawal?: Maybe<EthWithdrawal>;
  replaceOneXrplDeposit?: Maybe<XrplDeposit>;
  replaceOneXrplWithdrawal?: Maybe<XrplWithdrawal>;
  updateManyEthAuthSets?: Maybe<UpdateManyPayload>;
  updateManyEthDeposits?: Maybe<UpdateManyPayload>;
  updateManyEthWithdrawals?: Maybe<UpdateManyPayload>;
  updateManyXrplDeposits?: Maybe<UpdateManyPayload>;
  updateManyXrplWithdrawals?: Maybe<UpdateManyPayload>;
  updateOneEthAuthSet?: Maybe<EthAuthSet>;
  updateOneEthDeposit?: Maybe<EthDeposit>;
  updateOneEthWithdrawal?: Maybe<EthWithdrawal>;
  updateOneXrplDeposit?: Maybe<XrplDeposit>;
  updateOneXrplWithdrawal?: Maybe<XrplWithdrawal>;
  upsertOneEthAuthSet?: Maybe<EthAuthSet>;
  upsertOneEthDeposit?: Maybe<EthDeposit>;
  upsertOneEthWithdrawal?: Maybe<EthWithdrawal>;
  upsertOneXrplDeposit?: Maybe<XrplDeposit>;
  upsertOneXrplWithdrawal?: Maybe<XrplWithdrawal>;
};


export type MutationDeleteManyEthAuthSetsArgs = {
  query?: InputMaybe<EthAuthSetQueryInput>;
};


export type MutationDeleteManyEthDepositsArgs = {
  query?: InputMaybe<EthDepositQueryInput>;
};


export type MutationDeleteManyEthWithdrawalsArgs = {
  query?: InputMaybe<EthWithdrawalQueryInput>;
};


export type MutationDeleteManyXrplDepositsArgs = {
  query?: InputMaybe<XrplDepositQueryInput>;
};


export type MutationDeleteManyXrplWithdrawalsArgs = {
  query?: InputMaybe<XrplWithdrawalQueryInput>;
};


export type MutationDeleteOneEthAuthSetArgs = {
  query: EthAuthSetQueryInput;
};


export type MutationDeleteOneEthDepositArgs = {
  query: EthDepositQueryInput;
};


export type MutationDeleteOneEthWithdrawalArgs = {
  query: EthWithdrawalQueryInput;
};


export type MutationDeleteOneXrplDepositArgs = {
  query: XrplDepositQueryInput;
};


export type MutationDeleteOneXrplWithdrawalArgs = {
  query: XrplWithdrawalQueryInput;
};


export type MutationInsertManyEthAuthSetsArgs = {
  data: Array<EthAuthSetInsertInput>;
};


export type MutationInsertManyEthDepositsArgs = {
  data: Array<EthDepositInsertInput>;
};


export type MutationInsertManyEthWithdrawalsArgs = {
  data: Array<EthWithdrawalInsertInput>;
};


export type MutationInsertManyXrplDepositsArgs = {
  data: Array<XrplDepositInsertInput>;
};


export type MutationInsertManyXrplWithdrawalsArgs = {
  data: Array<XrplWithdrawalInsertInput>;
};


export type MutationInsertOneEthAuthSetArgs = {
  data: EthAuthSetInsertInput;
};


export type MutationInsertOneEthDepositArgs = {
  data: EthDepositInsertInput;
};


export type MutationInsertOneEthWithdrawalArgs = {
  data: EthWithdrawalInsertInput;
};


export type MutationInsertOneXrplDepositArgs = {
  data: XrplDepositInsertInput;
};


export type MutationInsertOneXrplWithdrawalArgs = {
  data: XrplWithdrawalInsertInput;
};


export type MutationReplaceOneEthAuthSetArgs = {
  data: EthAuthSetInsertInput;
  query?: InputMaybe<EthAuthSetQueryInput>;
};


export type MutationReplaceOneEthDepositArgs = {
  data: EthDepositInsertInput;
  query?: InputMaybe<EthDepositQueryInput>;
};


export type MutationReplaceOneEthWithdrawalArgs = {
  data: EthWithdrawalInsertInput;
  query?: InputMaybe<EthWithdrawalQueryInput>;
};


export type MutationReplaceOneXrplDepositArgs = {
  data: XrplDepositInsertInput;
  query?: InputMaybe<XrplDepositQueryInput>;
};


export type MutationReplaceOneXrplWithdrawalArgs = {
  data: XrplWithdrawalInsertInput;
  query?: InputMaybe<XrplWithdrawalQueryInput>;
};


export type MutationUpdateManyEthAuthSetsArgs = {
  query?: InputMaybe<EthAuthSetQueryInput>;
  set: EthAuthSetUpdateInput;
};


export type MutationUpdateManyEthDepositsArgs = {
  query?: InputMaybe<EthDepositQueryInput>;
  set: EthDepositUpdateInput;
};


export type MutationUpdateManyEthWithdrawalsArgs = {
  query?: InputMaybe<EthWithdrawalQueryInput>;
  set: EthWithdrawalUpdateInput;
};


export type MutationUpdateManyXrplDepositsArgs = {
  query?: InputMaybe<XrplDepositQueryInput>;
  set: XrplDepositUpdateInput;
};


export type MutationUpdateManyXrplWithdrawalsArgs = {
  query?: InputMaybe<XrplWithdrawalQueryInput>;
  set: XrplWithdrawalUpdateInput;
};


export type MutationUpdateOneEthAuthSetArgs = {
  query?: InputMaybe<EthAuthSetQueryInput>;
  set: EthAuthSetUpdateInput;
};


export type MutationUpdateOneEthDepositArgs = {
  query?: InputMaybe<EthDepositQueryInput>;
  set: EthDepositUpdateInput;
};


export type MutationUpdateOneEthWithdrawalArgs = {
  query?: InputMaybe<EthWithdrawalQueryInput>;
  set: EthWithdrawalUpdateInput;
};


export type MutationUpdateOneXrplDepositArgs = {
  query?: InputMaybe<XrplDepositQueryInput>;
  set: XrplDepositUpdateInput;
};


export type MutationUpdateOneXrplWithdrawalArgs = {
  query?: InputMaybe<XrplWithdrawalQueryInput>;
  set: XrplWithdrawalUpdateInput;
};


export type MutationUpsertOneEthAuthSetArgs = {
  data: EthAuthSetInsertInput;
  query?: InputMaybe<EthAuthSetQueryInput>;
};


export type MutationUpsertOneEthDepositArgs = {
  data: EthDepositInsertInput;
  query?: InputMaybe<EthDepositQueryInput>;
};


export type MutationUpsertOneEthWithdrawalArgs = {
  data: EthWithdrawalInsertInput;
  query?: InputMaybe<EthWithdrawalQueryInput>;
};


export type MutationUpsertOneXrplDepositArgs = {
  data: XrplDepositInsertInput;
  query?: InputMaybe<XrplDepositQueryInput>;
};


export type MutationUpsertOneXrplWithdrawalArgs = {
  data: XrplWithdrawalInsertInput;
  query?: InputMaybe<XrplWithdrawalQueryInput>;
};

export type Query = {
  __typename?: 'Query';
  ethAuthSet?: Maybe<EthAuthSet>;
  ethAuthSets: Array<Maybe<EthAuthSet>>;
  ethDeposit?: Maybe<EthDeposit>;
  ethDeposits: Array<Maybe<EthDeposit>>;
  ethWithdrawal?: Maybe<EthWithdrawal>;
  ethWithdrawals: Array<Maybe<EthWithdrawal>>;
  xrplDeposit?: Maybe<XrplDeposit>;
  xrplDeposits: Array<Maybe<XrplDeposit>>;
  xrplWithdrawal?: Maybe<XrplWithdrawal>;
  xrplWithdrawals: Array<Maybe<XrplWithdrawal>>;
};


export type QueryEthAuthSetArgs = {
  query?: InputMaybe<EthAuthSetQueryInput>;
};


export type QueryEthAuthSetsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<EthAuthSetQueryInput>;
  sortBy?: InputMaybe<EthAuthSetSortByInput>;
};


export type QueryEthDepositArgs = {
  query?: InputMaybe<EthDepositQueryInput>;
};


export type QueryEthDepositsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<EthDepositQueryInput>;
  sortBy?: InputMaybe<EthDepositSortByInput>;
};


export type QueryEthWithdrawalArgs = {
  query?: InputMaybe<EthWithdrawalQueryInput>;
};


export type QueryEthWithdrawalsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<EthWithdrawalQueryInput>;
  sortBy?: InputMaybe<EthWithdrawalSortByInput>;
};


export type QueryXrplDepositArgs = {
  query?: InputMaybe<XrplDepositQueryInput>;
};


export type QueryXrplDepositsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<XrplDepositQueryInput>;
  sortBy?: InputMaybe<XrplDepositSortByInput>;
};


export type QueryXrplWithdrawalArgs = {
  query?: InputMaybe<XrplWithdrawalQueryInput>;
};


export type QueryXrplWithdrawalsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<XrplWithdrawalQueryInput>;
  sortBy?: InputMaybe<XrplWithdrawalSortByInput>;
};

export type UpdateManyPayload = {
  __typename?: 'UpdateManyPayload';
  matchedCount: Scalars['Int']['output'];
  modifiedCount: Scalars['Int']['output'];
};

export type XrplDeposit = {
  __typename?: 'XrplDeposit';
  _id?: Maybe<Scalars['ObjectId']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  extrinsicId?: Maybe<Scalars['String']['output']>;
  from?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  to?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  xrpValue?: Maybe<XrplDepositXrpValue>;
  xrplHash?: Maybe<Scalars['String']['output']>;
};

export type XrplDepositInsertInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  xrpValue?: InputMaybe<XrplDepositXrpValueInsertInput>;
  xrplHash?: InputMaybe<Scalars['String']['input']>;
};

export type XrplDepositQueryInput = {
  AND?: InputMaybe<Array<XrplDepositQueryInput>>;
  OR?: InputMaybe<Array<XrplDepositQueryInput>>;
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_exists?: InputMaybe<Scalars['Boolean']['input']>;
  _id_gt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_gte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_in?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  _id_lt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_lte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_ne?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_nin?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  createdAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId_gt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_gte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  extrinsicId_lt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_lte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_ne?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_exists?: InputMaybe<Scalars['Boolean']['input']>;
  from_gt?: InputMaybe<Scalars['String']['input']>;
  from_gte?: InputMaybe<Scalars['String']['input']>;
  from_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from_lt?: InputMaybe<Scalars['String']['input']>;
  from_lte?: InputMaybe<Scalars['String']['input']>;
  from_ne?: InputMaybe<Scalars['String']['input']>;
  from_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_exists?: InputMaybe<Scalars['Boolean']['input']>;
  status_gt?: InputMaybe<Scalars['String']['input']>;
  status_gte?: InputMaybe<Scalars['String']['input']>;
  status_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status_lt?: InputMaybe<Scalars['String']['input']>;
  status_lte?: InputMaybe<Scalars['String']['input']>;
  status_ne?: InputMaybe<Scalars['String']['input']>;
  status_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_exists?: InputMaybe<Scalars['Boolean']['input']>;
  to_gt?: InputMaybe<Scalars['String']['input']>;
  to_gte?: InputMaybe<Scalars['String']['input']>;
  to_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to_lt?: InputMaybe<Scalars['String']['input']>;
  to_lte?: InputMaybe<Scalars['String']['input']>;
  to_ne?: InputMaybe<Scalars['String']['input']>;
  to_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  updatedAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  xrpValue?: InputMaybe<XrplDepositXrpValueQueryInput>;
  xrpValue_exists?: InputMaybe<Scalars['Boolean']['input']>;
  xrplHash?: InputMaybe<Scalars['String']['input']>;
  xrplHash_exists?: InputMaybe<Scalars['Boolean']['input']>;
  xrplHash_gt?: InputMaybe<Scalars['String']['input']>;
  xrplHash_gte?: InputMaybe<Scalars['String']['input']>;
  xrplHash_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  xrplHash_lt?: InputMaybe<Scalars['String']['input']>;
  xrplHash_lte?: InputMaybe<Scalars['String']['input']>;
  xrplHash_ne?: InputMaybe<Scalars['String']['input']>;
  xrplHash_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export enum XrplDepositSortByInput {
  CreatedatAsc = 'CREATEDAT_ASC',
  CreatedatDesc = 'CREATEDAT_DESC',
  ExtrinsicidAsc = 'EXTRINSICID_ASC',
  ExtrinsicidDesc = 'EXTRINSICID_DESC',
  FromAsc = 'FROM_ASC',
  FromDesc = 'FROM_DESC',
  StatusAsc = 'STATUS_ASC',
  StatusDesc = 'STATUS_DESC',
  ToAsc = 'TO_ASC',
  ToDesc = 'TO_DESC',
  UpdatedatAsc = 'UPDATEDAT_ASC',
  UpdatedatDesc = 'UPDATEDAT_DESC',
  XrplhashAsc = 'XRPLHASH_ASC',
  XrplhashDesc = 'XRPLHASH_DESC',
  IdAsc = '_ID_ASC',
  IdDesc = '_ID_DESC'
}

export type XrplDepositUpdateInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_unset?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_unset?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_unset?: InputMaybe<Scalars['Boolean']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_unset?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  xrpValue?: InputMaybe<XrplDepositXrpValueUpdateInput>;
  xrpValue_unset?: InputMaybe<Scalars['Boolean']['input']>;
  xrplHash?: InputMaybe<Scalars['String']['input']>;
  xrplHash_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplDepositXrpValue = {
  __typename?: 'XrplDepositXrpValue';
  amount?: Maybe<Scalars['String']['output']>;
  tokenName?: Maybe<Scalars['String']['output']>;
};

export type XrplDepositXrpValueInsertInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  tokenName?: InputMaybe<Scalars['String']['input']>;
};

export type XrplDepositXrpValueQueryInput = {
  AND?: InputMaybe<Array<XrplDepositXrpValueQueryInput>>;
  OR?: InputMaybe<Array<XrplDepositXrpValueQueryInput>>;
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  amount_gt?: InputMaybe<Scalars['String']['input']>;
  amount_gte?: InputMaybe<Scalars['String']['input']>;
  amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  amount_lt?: InputMaybe<Scalars['String']['input']>;
  amount_lte?: InputMaybe<Scalars['String']['input']>;
  amount_ne?: InputMaybe<Scalars['String']['input']>;
  amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenName?: InputMaybe<Scalars['String']['input']>;
  tokenName_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenName_gt?: InputMaybe<Scalars['String']['input']>;
  tokenName_gte?: InputMaybe<Scalars['String']['input']>;
  tokenName_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenName_lt?: InputMaybe<Scalars['String']['input']>;
  tokenName_lte?: InputMaybe<Scalars['String']['input']>;
  tokenName_ne?: InputMaybe<Scalars['String']['input']>;
  tokenName_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type XrplDepositXrpValueUpdateInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenName?: InputMaybe<Scalars['String']['input']>;
  tokenName_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawal = {
  __typename?: 'XrplWithdrawal';
  _id?: Maybe<Scalars['ObjectId']['output']>;
  auxData?: Maybe<XrplWithdrawalAuxDatum>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  eventBlob?: Maybe<Scalars['String']['output']>;
  eventId?: Maybe<Scalars['Long']['output']>;
  eventSigners?: Maybe<Array<Maybe<XrplWithdrawalEventSigner>>>;
  extrinsicId?: Maybe<Scalars['String']['output']>;
  from?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  to?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  xrpValue?: Maybe<XrplWithdrawalXrpValue>;
  xrplHash?: Maybe<Scalars['String']['output']>;
};

export type XrplWithdrawalAuxDatum = {
  __typename?: 'XrplWithdrawalAuxDatum';
  xrplResponse?: Maybe<XrplWithdrawalAuxDatumXrplResponse>;
};

export type XrplWithdrawalAuxDatumInsertInput = {
  xrplResponse?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseInsertInput>;
};

export type XrplWithdrawalAuxDatumQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalAuxDatumQueryInput>>;
  OR?: InputMaybe<Array<XrplWithdrawalAuxDatumQueryInput>>;
  xrplResponse?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseQueryInput>;
  xrplResponse_exists?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumUpdateInput = {
  xrplResponse?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseUpdateInput>;
  xrplResponse_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponse = {
  __typename?: 'XrplWithdrawalAuxDatumXrplResponse';
  engine_result?: Maybe<Scalars['String']['output']>;
  engine_result_code?: Maybe<Scalars['Int']['output']>;
  engine_result_message?: Maybe<Scalars['String']['output']>;
  tx_blob?: Maybe<Scalars['String']['output']>;
  tx_json?: Maybe<XrplWithdrawalAuxDatumXrplResponseTx_Json>;
};

export type XrplWithdrawalAuxDatumXrplResponseInsertInput = {
  engine_result?: InputMaybe<Scalars['String']['input']>;
  engine_result_code?: InputMaybe<Scalars['Int']['input']>;
  engine_result_message?: InputMaybe<Scalars['String']['input']>;
  tx_blob?: InputMaybe<Scalars['String']['input']>;
  tx_json?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonInsertInput>;
};

export type XrplWithdrawalAuxDatumXrplResponseQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseQueryInput>>;
  OR?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseQueryInput>>;
  engine_result?: InputMaybe<Scalars['String']['input']>;
  engine_result_code?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_exists?: InputMaybe<Scalars['Boolean']['input']>;
  engine_result_code_gt?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_gte?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  engine_result_code_lt?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_lte?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_ne?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_nin?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  engine_result_exists?: InputMaybe<Scalars['Boolean']['input']>;
  engine_result_gt?: InputMaybe<Scalars['String']['input']>;
  engine_result_gte?: InputMaybe<Scalars['String']['input']>;
  engine_result_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  engine_result_lt?: InputMaybe<Scalars['String']['input']>;
  engine_result_lte?: InputMaybe<Scalars['String']['input']>;
  engine_result_message?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_exists?: InputMaybe<Scalars['Boolean']['input']>;
  engine_result_message_gt?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_gte?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  engine_result_message_lt?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_lte?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_ne?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  engine_result_ne?: InputMaybe<Scalars['String']['input']>;
  engine_result_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tx_blob?: InputMaybe<Scalars['String']['input']>;
  tx_blob_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tx_blob_gt?: InputMaybe<Scalars['String']['input']>;
  tx_blob_gte?: InputMaybe<Scalars['String']['input']>;
  tx_blob_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tx_blob_lt?: InputMaybe<Scalars['String']['input']>;
  tx_blob_lte?: InputMaybe<Scalars['String']['input']>;
  tx_blob_ne?: InputMaybe<Scalars['String']['input']>;
  tx_blob_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tx_json?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonQueryInput>;
  tx_json_exists?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_Json = {
  __typename?: 'XrplWithdrawalAuxDatumXrplResponseTx_json';
  Account?: Maybe<Scalars['String']['output']>;
  Amount?: Maybe<Scalars['String']['output']>;
  Destination?: Maybe<Scalars['String']['output']>;
  Fee?: Maybe<Scalars['String']['output']>;
  Flags?: Maybe<Scalars['Long']['output']>;
  Sequence?: Maybe<Scalars['Int']['output']>;
  Signers?: Maybe<Array<Maybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSigner>>>;
  SigningPubKey?: Maybe<Scalars['String']['output']>;
  TicketSequence?: Maybe<Scalars['Int']['output']>;
  TransactionType?: Maybe<Scalars['String']['output']>;
  hash?: Maybe<Scalars['String']['output']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonInsertInput = {
  Account?: InputMaybe<Scalars['String']['input']>;
  Amount?: InputMaybe<Scalars['String']['input']>;
  Destination?: InputMaybe<Scalars['String']['input']>;
  Fee?: InputMaybe<Scalars['String']['input']>;
  Flags?: InputMaybe<Scalars['Long']['input']>;
  Sequence?: InputMaybe<Scalars['Int']['input']>;
  Signers?: InputMaybe<Array<InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerInsertInput>>>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  TicketSequence?: InputMaybe<Scalars['Int']['input']>;
  TransactionType?: InputMaybe<Scalars['String']['input']>;
  hash?: InputMaybe<Scalars['String']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseTx_JsonQueryInput>>;
  Account?: InputMaybe<Scalars['String']['input']>;
  Account_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Account_gt?: InputMaybe<Scalars['String']['input']>;
  Account_gte?: InputMaybe<Scalars['String']['input']>;
  Account_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Account_lt?: InputMaybe<Scalars['String']['input']>;
  Account_lte?: InputMaybe<Scalars['String']['input']>;
  Account_ne?: InputMaybe<Scalars['String']['input']>;
  Account_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Amount?: InputMaybe<Scalars['String']['input']>;
  Amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Amount_gt?: InputMaybe<Scalars['String']['input']>;
  Amount_gte?: InputMaybe<Scalars['String']['input']>;
  Amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Amount_lt?: InputMaybe<Scalars['String']['input']>;
  Amount_lte?: InputMaybe<Scalars['String']['input']>;
  Amount_ne?: InputMaybe<Scalars['String']['input']>;
  Amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Destination?: InputMaybe<Scalars['String']['input']>;
  Destination_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Destination_gt?: InputMaybe<Scalars['String']['input']>;
  Destination_gte?: InputMaybe<Scalars['String']['input']>;
  Destination_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Destination_lt?: InputMaybe<Scalars['String']['input']>;
  Destination_lte?: InputMaybe<Scalars['String']['input']>;
  Destination_ne?: InputMaybe<Scalars['String']['input']>;
  Destination_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Fee?: InputMaybe<Scalars['String']['input']>;
  Fee_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Fee_gt?: InputMaybe<Scalars['String']['input']>;
  Fee_gte?: InputMaybe<Scalars['String']['input']>;
  Fee_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Fee_lt?: InputMaybe<Scalars['String']['input']>;
  Fee_lte?: InputMaybe<Scalars['String']['input']>;
  Fee_ne?: InputMaybe<Scalars['String']['input']>;
  Fee_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Flags?: InputMaybe<Scalars['Long']['input']>;
  Flags_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Flags_gt?: InputMaybe<Scalars['Long']['input']>;
  Flags_gte?: InputMaybe<Scalars['Long']['input']>;
  Flags_in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  Flags_lt?: InputMaybe<Scalars['Long']['input']>;
  Flags_lte?: InputMaybe<Scalars['Long']['input']>;
  Flags_ne?: InputMaybe<Scalars['Long']['input']>;
  Flags_nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  OR?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseTx_JsonQueryInput>>;
  Sequence?: InputMaybe<Scalars['Int']['input']>;
  Sequence_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Sequence_gt?: InputMaybe<Scalars['Int']['input']>;
  Sequence_gte?: InputMaybe<Scalars['Int']['input']>;
  Sequence_in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  Sequence_lt?: InputMaybe<Scalars['Int']['input']>;
  Sequence_lte?: InputMaybe<Scalars['Int']['input']>;
  Sequence_ne?: InputMaybe<Scalars['Int']['input']>;
  Sequence_nin?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  Signers?: InputMaybe<Array<InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerQueryInput>>>;
  Signers_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Signers_in?: InputMaybe<Array<InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerQueryInput>>>;
  Signers_nin?: InputMaybe<Array<InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerQueryInput>>>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_exists?: InputMaybe<Scalars['Boolean']['input']>;
  SigningPubKey_gt?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_gte?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  SigningPubKey_lt?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_lte?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_ne?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  TicketSequence?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_exists?: InputMaybe<Scalars['Boolean']['input']>;
  TicketSequence_gt?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_gte?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  TicketSequence_lt?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_lte?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_ne?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_nin?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  TransactionType?: InputMaybe<Scalars['String']['input']>;
  TransactionType_exists?: InputMaybe<Scalars['Boolean']['input']>;
  TransactionType_gt?: InputMaybe<Scalars['String']['input']>;
  TransactionType_gte?: InputMaybe<Scalars['String']['input']>;
  TransactionType_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  TransactionType_lt?: InputMaybe<Scalars['String']['input']>;
  TransactionType_lte?: InputMaybe<Scalars['String']['input']>;
  TransactionType_ne?: InputMaybe<Scalars['String']['input']>;
  TransactionType_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  hash?: InputMaybe<Scalars['String']['input']>;
  hash_exists?: InputMaybe<Scalars['Boolean']['input']>;
  hash_gt?: InputMaybe<Scalars['String']['input']>;
  hash_gte?: InputMaybe<Scalars['String']['input']>;
  hash_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  hash_lt?: InputMaybe<Scalars['String']['input']>;
  hash_lte?: InputMaybe<Scalars['String']['input']>;
  hash_ne?: InputMaybe<Scalars['String']['input']>;
  hash_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSigner = {
  __typename?: 'XrplWithdrawalAuxDatumXrplResponseTx_jsonSigner';
  Signer?: Maybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSigner>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerInsertInput = {
  Signer?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerInsertInput>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerQueryInput>>;
  OR?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerQueryInput>>;
  Signer?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerQueryInput>;
  Signer_exists?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSigner = {
  __typename?: 'XrplWithdrawalAuxDatumXrplResponseTx_jsonSignerSigner';
  Account?: Maybe<Scalars['String']['output']>;
  SigningPubKey?: Maybe<Scalars['String']['output']>;
  TxnSignature?: Maybe<Scalars['String']['output']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerInsertInput = {
  Account?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  TxnSignature?: InputMaybe<Scalars['String']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerQueryInput>>;
  Account?: InputMaybe<Scalars['String']['input']>;
  Account_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Account_gt?: InputMaybe<Scalars['String']['input']>;
  Account_gte?: InputMaybe<Scalars['String']['input']>;
  Account_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Account_lt?: InputMaybe<Scalars['String']['input']>;
  Account_lte?: InputMaybe<Scalars['String']['input']>;
  Account_ne?: InputMaybe<Scalars['String']['input']>;
  Account_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  OR?: InputMaybe<Array<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerQueryInput>>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_exists?: InputMaybe<Scalars['Boolean']['input']>;
  SigningPubKey_gt?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_gte?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  SigningPubKey_lt?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_lte?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_ne?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  TxnSignature?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_exists?: InputMaybe<Scalars['Boolean']['input']>;
  TxnSignature_gt?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_gte?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  TxnSignature_lt?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_lte?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_ne?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerUpdateInput = {
  Account?: InputMaybe<Scalars['String']['input']>;
  Account_unset?: InputMaybe<Scalars['Boolean']['input']>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_unset?: InputMaybe<Scalars['Boolean']['input']>;
  TxnSignature?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerUpdateInput = {
  Signer?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerSignerUpdateInput>;
  Signer_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseTx_JsonUpdateInput = {
  Account?: InputMaybe<Scalars['String']['input']>;
  Account_unset?: InputMaybe<Scalars['Boolean']['input']>;
  Amount?: InputMaybe<Scalars['String']['input']>;
  Amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  Destination?: InputMaybe<Scalars['String']['input']>;
  Destination_unset?: InputMaybe<Scalars['Boolean']['input']>;
  Fee?: InputMaybe<Scalars['String']['input']>;
  Fee_unset?: InputMaybe<Scalars['Boolean']['input']>;
  Flags?: InputMaybe<Scalars['Long']['input']>;
  Flags_unset?: InputMaybe<Scalars['Boolean']['input']>;
  Sequence?: InputMaybe<Scalars['Int']['input']>;
  Sequence_inc?: InputMaybe<Scalars['Int']['input']>;
  Sequence_unset?: InputMaybe<Scalars['Boolean']['input']>;
  Signers?: InputMaybe<Array<InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonSignerUpdateInput>>>;
  Signers_unset?: InputMaybe<Scalars['Boolean']['input']>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_unset?: InputMaybe<Scalars['Boolean']['input']>;
  TicketSequence?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_inc?: InputMaybe<Scalars['Int']['input']>;
  TicketSequence_unset?: InputMaybe<Scalars['Boolean']['input']>;
  TransactionType?: InputMaybe<Scalars['String']['input']>;
  TransactionType_unset?: InputMaybe<Scalars['Boolean']['input']>;
  hash?: InputMaybe<Scalars['String']['input']>;
  hash_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalAuxDatumXrplResponseUpdateInput = {
  engine_result?: InputMaybe<Scalars['String']['input']>;
  engine_result_code?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_inc?: InputMaybe<Scalars['Int']['input']>;
  engine_result_code_unset?: InputMaybe<Scalars['Boolean']['input']>;
  engine_result_message?: InputMaybe<Scalars['String']['input']>;
  engine_result_message_unset?: InputMaybe<Scalars['Boolean']['input']>;
  engine_result_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tx_blob?: InputMaybe<Scalars['String']['input']>;
  tx_blob_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tx_json?: InputMaybe<XrplWithdrawalAuxDatumXrplResponseTx_JsonUpdateInput>;
  tx_json_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalEventSigner = {
  __typename?: 'XrplWithdrawalEventSigner';
  Signer?: Maybe<XrplWithdrawalEventSignerSigner>;
};

export type XrplWithdrawalEventSignerInsertInput = {
  Signer?: InputMaybe<XrplWithdrawalEventSignerSignerInsertInput>;
};

export type XrplWithdrawalEventSignerQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalEventSignerQueryInput>>;
  OR?: InputMaybe<Array<XrplWithdrawalEventSignerQueryInput>>;
  Signer?: InputMaybe<XrplWithdrawalEventSignerSignerQueryInput>;
  Signer_exists?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalEventSignerSigner = {
  __typename?: 'XrplWithdrawalEventSignerSigner';
  Account?: Maybe<Scalars['String']['output']>;
  SigningPubKey?: Maybe<Scalars['String']['output']>;
  TxnSignature?: Maybe<Scalars['String']['output']>;
};

export type XrplWithdrawalEventSignerSignerInsertInput = {
  Account?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  TxnSignature?: InputMaybe<Scalars['String']['input']>;
};

export type XrplWithdrawalEventSignerSignerQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalEventSignerSignerQueryInput>>;
  Account?: InputMaybe<Scalars['String']['input']>;
  Account_exists?: InputMaybe<Scalars['Boolean']['input']>;
  Account_gt?: InputMaybe<Scalars['String']['input']>;
  Account_gte?: InputMaybe<Scalars['String']['input']>;
  Account_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  Account_lt?: InputMaybe<Scalars['String']['input']>;
  Account_lte?: InputMaybe<Scalars['String']['input']>;
  Account_ne?: InputMaybe<Scalars['String']['input']>;
  Account_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  OR?: InputMaybe<Array<XrplWithdrawalEventSignerSignerQueryInput>>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_exists?: InputMaybe<Scalars['Boolean']['input']>;
  SigningPubKey_gt?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_gte?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  SigningPubKey_lt?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_lte?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_ne?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  TxnSignature?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_exists?: InputMaybe<Scalars['Boolean']['input']>;
  TxnSignature_gt?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_gte?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  TxnSignature_lt?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_lte?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_ne?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type XrplWithdrawalEventSignerSignerUpdateInput = {
  Account?: InputMaybe<Scalars['String']['input']>;
  Account_unset?: InputMaybe<Scalars['Boolean']['input']>;
  SigningPubKey?: InputMaybe<Scalars['String']['input']>;
  SigningPubKey_unset?: InputMaybe<Scalars['Boolean']['input']>;
  TxnSignature?: InputMaybe<Scalars['String']['input']>;
  TxnSignature_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalEventSignerUpdateInput = {
  Signer?: InputMaybe<XrplWithdrawalEventSignerSignerUpdateInput>;
  Signer_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalInsertInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  auxData?: InputMaybe<XrplWithdrawalAuxDatumInsertInput>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  eventBlob?: InputMaybe<Scalars['String']['input']>;
  eventId?: InputMaybe<Scalars['Long']['input']>;
  eventSigners?: InputMaybe<Array<InputMaybe<XrplWithdrawalEventSignerInsertInput>>>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  xrpValue?: InputMaybe<XrplWithdrawalXrpValueInsertInput>;
  xrplHash?: InputMaybe<Scalars['String']['input']>;
};

export type XrplWithdrawalQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalQueryInput>>;
  OR?: InputMaybe<Array<XrplWithdrawalQueryInput>>;
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_exists?: InputMaybe<Scalars['Boolean']['input']>;
  _id_gt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_gte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_in?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  _id_lt?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_lte?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_ne?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_nin?: InputMaybe<Array<InputMaybe<Scalars['ObjectId']['input']>>>;
  auxData?: InputMaybe<XrplWithdrawalAuxDatumQueryInput>;
  auxData_exists?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  createdAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  eventBlob?: InputMaybe<Scalars['String']['input']>;
  eventBlob_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventBlob_gt?: InputMaybe<Scalars['String']['input']>;
  eventBlob_gte?: InputMaybe<Scalars['String']['input']>;
  eventBlob_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  eventBlob_lt?: InputMaybe<Scalars['String']['input']>;
  eventBlob_lte?: InputMaybe<Scalars['String']['input']>;
  eventBlob_ne?: InputMaybe<Scalars['String']['input']>;
  eventBlob_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  eventId?: InputMaybe<Scalars['Long']['input']>;
  eventId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventId_gt?: InputMaybe<Scalars['Long']['input']>;
  eventId_gte?: InputMaybe<Scalars['Long']['input']>;
  eventId_in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  eventId_lt?: InputMaybe<Scalars['Long']['input']>;
  eventId_lte?: InputMaybe<Scalars['Long']['input']>;
  eventId_ne?: InputMaybe<Scalars['Long']['input']>;
  eventId_nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  eventSigners?: InputMaybe<Array<InputMaybe<XrplWithdrawalEventSignerQueryInput>>>;
  eventSigners_exists?: InputMaybe<Scalars['Boolean']['input']>;
  eventSigners_in?: InputMaybe<Array<InputMaybe<XrplWithdrawalEventSignerQueryInput>>>;
  eventSigners_nin?: InputMaybe<Array<InputMaybe<XrplWithdrawalEventSignerQueryInput>>>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_exists?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId_gt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_gte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  extrinsicId_lt?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_lte?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_ne?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_exists?: InputMaybe<Scalars['Boolean']['input']>;
  from_gt?: InputMaybe<Scalars['String']['input']>;
  from_gte?: InputMaybe<Scalars['String']['input']>;
  from_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  from_lt?: InputMaybe<Scalars['String']['input']>;
  from_lte?: InputMaybe<Scalars['String']['input']>;
  from_ne?: InputMaybe<Scalars['String']['input']>;
  from_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_exists?: InputMaybe<Scalars['Boolean']['input']>;
  status_gt?: InputMaybe<Scalars['String']['input']>;
  status_gte?: InputMaybe<Scalars['String']['input']>;
  status_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  status_lt?: InputMaybe<Scalars['String']['input']>;
  status_lte?: InputMaybe<Scalars['String']['input']>;
  status_ne?: InputMaybe<Scalars['String']['input']>;
  status_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_exists?: InputMaybe<Scalars['Boolean']['input']>;
  to_gt?: InputMaybe<Scalars['String']['input']>;
  to_gte?: InputMaybe<Scalars['String']['input']>;
  to_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  to_lt?: InputMaybe<Scalars['String']['input']>;
  to_lte?: InputMaybe<Scalars['String']['input']>;
  to_ne?: InputMaybe<Scalars['String']['input']>;
  to_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_exists?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt_gt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_gte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  updatedAt_lt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_lte?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_ne?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  xrpValue?: InputMaybe<XrplWithdrawalXrpValueQueryInput>;
  xrpValue_exists?: InputMaybe<Scalars['Boolean']['input']>;
  xrplHash?: InputMaybe<Scalars['String']['input']>;
  xrplHash_exists?: InputMaybe<Scalars['Boolean']['input']>;
  xrplHash_gt?: InputMaybe<Scalars['String']['input']>;
  xrplHash_gte?: InputMaybe<Scalars['String']['input']>;
  xrplHash_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  xrplHash_lt?: InputMaybe<Scalars['String']['input']>;
  xrplHash_lte?: InputMaybe<Scalars['String']['input']>;
  xrplHash_ne?: InputMaybe<Scalars['String']['input']>;
  xrplHash_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export enum XrplWithdrawalSortByInput {
  CreatedatAsc = 'CREATEDAT_ASC',
  CreatedatDesc = 'CREATEDAT_DESC',
  EventblobAsc = 'EVENTBLOB_ASC',
  EventblobDesc = 'EVENTBLOB_DESC',
  EventidAsc = 'EVENTID_ASC',
  EventidDesc = 'EVENTID_DESC',
  ExtrinsicidAsc = 'EXTRINSICID_ASC',
  ExtrinsicidDesc = 'EXTRINSICID_DESC',
  FromAsc = 'FROM_ASC',
  FromDesc = 'FROM_DESC',
  StatusAsc = 'STATUS_ASC',
  StatusDesc = 'STATUS_DESC',
  ToAsc = 'TO_ASC',
  ToDesc = 'TO_DESC',
  UpdatedatAsc = 'UPDATEDAT_ASC',
  UpdatedatDesc = 'UPDATEDAT_DESC',
  XrplhashAsc = 'XRPLHASH_ASC',
  XrplhashDesc = 'XRPLHASH_DESC',
  IdAsc = '_ID_ASC',
  IdDesc = '_ID_DESC'
}

export type XrplWithdrawalUpdateInput = {
  _id?: InputMaybe<Scalars['ObjectId']['input']>;
  _id_unset?: InputMaybe<Scalars['Boolean']['input']>;
  auxData?: InputMaybe<XrplWithdrawalAuxDatumUpdateInput>;
  auxData_unset?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  createdAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventBlob?: InputMaybe<Scalars['String']['input']>;
  eventBlob_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventId?: InputMaybe<Scalars['Long']['input']>;
  eventId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  eventSigners?: InputMaybe<Array<InputMaybe<XrplWithdrawalEventSignerUpdateInput>>>;
  eventSigners_unset?: InputMaybe<Scalars['Boolean']['input']>;
  extrinsicId?: InputMaybe<Scalars['String']['input']>;
  extrinsicId_unset?: InputMaybe<Scalars['Boolean']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
  from_unset?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  status_unset?: InputMaybe<Scalars['Boolean']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
  to_unset?: InputMaybe<Scalars['Boolean']['input']>;
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  updatedAt_unset?: InputMaybe<Scalars['Boolean']['input']>;
  xrpValue?: InputMaybe<XrplWithdrawalXrpValueUpdateInput>;
  xrpValue_unset?: InputMaybe<Scalars['Boolean']['input']>;
  xrplHash?: InputMaybe<Scalars['String']['input']>;
  xrplHash_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type XrplWithdrawalXrpValue = {
  __typename?: 'XrplWithdrawalXrpValue';
  amount?: Maybe<Scalars['String']['output']>;
  tokenName?: Maybe<Scalars['String']['output']>;
};

export type XrplWithdrawalXrpValueInsertInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  tokenName?: InputMaybe<Scalars['String']['input']>;
};

export type XrplWithdrawalXrpValueQueryInput = {
  AND?: InputMaybe<Array<XrplWithdrawalXrpValueQueryInput>>;
  OR?: InputMaybe<Array<XrplWithdrawalXrpValueQueryInput>>;
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_exists?: InputMaybe<Scalars['Boolean']['input']>;
  amount_gt?: InputMaybe<Scalars['String']['input']>;
  amount_gte?: InputMaybe<Scalars['String']['input']>;
  amount_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  amount_lt?: InputMaybe<Scalars['String']['input']>;
  amount_lte?: InputMaybe<Scalars['String']['input']>;
  amount_ne?: InputMaybe<Scalars['String']['input']>;
  amount_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenName?: InputMaybe<Scalars['String']['input']>;
  tokenName_exists?: InputMaybe<Scalars['Boolean']['input']>;
  tokenName_gt?: InputMaybe<Scalars['String']['input']>;
  tokenName_gte?: InputMaybe<Scalars['String']['input']>;
  tokenName_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  tokenName_lt?: InputMaybe<Scalars['String']['input']>;
  tokenName_lte?: InputMaybe<Scalars['String']['input']>;
  tokenName_ne?: InputMaybe<Scalars['String']['input']>;
  tokenName_nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type XrplWithdrawalXrpValueUpdateInput = {
  amount?: InputMaybe<Scalars['String']['input']>;
  amount_unset?: InputMaybe<Scalars['Boolean']['input']>;
  tokenName?: InputMaybe<Scalars['String']['input']>;
  tokenName_unset?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GetAddressEthDepositsQueryVariables = Exact<{
  address: Array<InputMaybe<Scalars['String']['input']>> | InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAddressEthDepositsQuery = { __typename?: 'Query', ethDeposits: Array<{ __typename?: 'EthDeposit', createdAt?: any | null, ethHash?: string | null, extrinsicId?: string | null, status?: string | null, updatedAt?: any | null, ethValue?: { __typename?: 'EthDepositEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthDepositErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthDepositErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null } | null> };

export type GetAddressEthTransactionsQueryVariables = Exact<{
  address: Array<InputMaybe<Scalars['String']['input']>> | InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAddressEthTransactionsQuery = { __typename?: 'Query', ethDeposits: Array<{ __typename?: 'EthDeposit', createdAt?: any | null, updatedAt?: any | null, ethHash?: string | null, extrinsicId?: string | null, status?: string | null, ethValue?: { __typename?: 'EthDepositEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthDepositErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthDepositErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null } | null>, ethWithdrawals: Array<{ __typename?: 'EthWithdrawal', createdAt?: any | null, updatedAt?: any | null, ethHash?: string | null, extrinsicId?: string | null, status?: string | null, ethValue?: { __typename?: 'EthWithdrawalEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthWithdrawalErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthWithdrawalErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null, eventInfo?: { __typename?: 'EthWithdrawalEventInfo', source?: string | null, message?: string | null, destination?: string | null } | null } | null> };

export type GetAddressEthWithdrawalsQueryVariables = Exact<{
  address: Array<InputMaybe<Scalars['String']['input']>> | InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAddressEthWithdrawalsQuery = { __typename?: 'Query', ethWithdrawals: Array<{ __typename?: 'EthWithdrawal', createdAt?: any | null, updatedAt?: any | null, ethHash?: string | null, extrinsicId?: string | null, status?: string | null, ethValue?: { __typename?: 'EthWithdrawalEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthWithdrawalErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthWithdrawalErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null, eventInfo?: { __typename?: 'EthWithdrawalEventInfo', source?: string | null, message?: string | null, destination?: string | null } | null } | null> };

export type GetAddressXrpDepositsQueryVariables = Exact<{
  address: Array<InputMaybe<Scalars['String']['input']>> | InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAddressXrpDepositsQuery = { __typename?: 'Query', xrplDeposits: Array<{ __typename?: 'XrplDeposit', createdAt?: any | null, updatedAt?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplDepositXrpValue', amount?: string | null, tokenName?: string | null } | null } | null> };

export type GetAddressXrpTransactionsQueryVariables = Exact<{
  address: Array<InputMaybe<Scalars['String']['input']>> | InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAddressXrpTransactionsQuery = { __typename?: 'Query', xrplDeposits: Array<{ __typename?: 'XrplDeposit', createdAt?: any | null, updatedAt?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplDepositXrpValue', amount?: string | null, tokenName?: string | null } | null } | null>, xrplWithdrawals: Array<{ __typename?: 'XrplWithdrawal', createdAt?: any | null, updatedAt?: any | null, eventId?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplWithdrawalXrpValue', amount?: string | null, tokenName?: string | null } | null } | null> };

export type GetAddressXrpWithdrawalsQueryVariables = Exact<{
  address: Array<InputMaybe<Scalars['String']['input']>> | InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAddressXrpWithdrawalsQuery = { __typename?: 'Query', xrplWithdrawals: Array<{ __typename?: 'XrplWithdrawal', createdAt?: any | null, updatedAt?: any | null, eventId?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplWithdrawalXrpValue', amount?: string | null, tokenName?: string | null } | null } | null> };

export type GetEthTxByEthHashQueryVariables = Exact<{
  ethHash: Scalars['String']['input'];
}>;


export type GetEthTxByEthHashQuery = { __typename?: 'Query', ethDeposits: Array<{ __typename?: 'EthDeposit', createdAt?: any | null, ethHash?: string | null, extrinsicId?: string | null, status?: string | null, updatedAt?: any | null, ethValue?: { __typename?: 'EthDepositEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthDepositErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthDepositErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null } | null>, ethWithdrawals: Array<{ __typename?: 'EthWithdrawal', createdAt?: any | null, extrinsicId?: string | null, status?: string | null, ethHash?: string | null, updatedAt?: any | null, ethValue?: { __typename?: 'EthWithdrawalEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthWithdrawalErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthWithdrawalErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null, eventInfo?: { __typename?: 'EthWithdrawalEventInfo', source?: string | null, message?: string | null, destination?: string | null } | null } | null> };

export type GetEthTxByExtrinsicIdQueryVariables = Exact<{
  extrinsicId: Scalars['String']['input'];
}>;


export type GetEthTxByExtrinsicIdQuery = { __typename?: 'Query', ethDeposits: Array<{ __typename?: 'EthDeposit', createdAt?: any | null, ethHash?: string | null, extrinsicId?: string | null, status?: string | null, updatedAt?: any | null, ethValue?: { __typename?: 'EthDepositEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthDepositErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthDepositErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null } | null>, ethWithdrawals: Array<{ __typename?: 'EthWithdrawal', createdAt?: any | null, extrinsicId?: string | null, status?: string | null, ethHash?: string | null, updatedAt?: any | null, ethValue?: { __typename?: 'EthWithdrawalEthValue', amount?: string | null, tokenAddress?: string | null } | null, erc20Value?: { __typename?: 'EthWithdrawalErc20Value', amount?: string | null, tokenAddress?: string | null } | null, erc721Value?: Array<{ __typename?: 'EthWithdrawalErc721Value', tokenIds?: Array<string | null> | null, tokenAddress?: string | null } | null> | null, eventInfo?: { __typename?: 'EthWithdrawalEventInfo', source?: string | null, message?: string | null, destination?: string | null } | null } | null> };

export type GetXrpTxByExtrinsicIdQueryVariables = Exact<{
  extrinsicId: Scalars['String']['input'];
}>;


export type GetXrpTxByExtrinsicIdQuery = { __typename?: 'Query', xrplDeposits: Array<{ __typename?: 'XrplDeposit', createdAt?: any | null, updatedAt?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplDepositXrpValue', amount?: string | null, tokenName?: string | null } | null } | null>, xrplWithdrawals: Array<{ __typename?: 'XrplWithdrawal', createdAt?: any | null, updatedAt?: any | null, eventId?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplWithdrawalXrpValue', amount?: string | null, tokenName?: string | null } | null } | null> };

export type GetXrpTxByXrplHashQueryVariables = Exact<{
  xrplHash: Scalars['String']['input'];
}>;


export type GetXrpTxByXrplHashQuery = { __typename?: 'Query', xrplDeposits: Array<{ __typename?: 'XrplDeposit', createdAt?: any | null, updatedAt?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplDepositXrpValue', amount?: string | null, tokenName?: string | null } | null } | null>, xrplWithdrawals: Array<{ __typename?: 'XrplWithdrawal', createdAt?: any | null, updatedAt?: any | null, eventId?: any | null, extrinsicId?: string | null, to?: string | null, from?: string | null, status?: string | null, xrplHash?: string | null, xrpValue?: { __typename?: 'XrplWithdrawalXrpValue', amount?: string | null, tokenName?: string | null } | null } | null> };


export const GetAddressEthDepositsDocument = gql`
    query GetAddressEthDeposits($address: [String]!, $limit: Int) {
  ethDeposits(query: {to_in: $address}, limit: $limit, sortBy: CREATEDAT_DESC) {
    createdAt
    ethHash
    extrinsicId
    status
    updatedAt
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
  }
}
    `;
export const GetAddressEthTransactionsDocument = gql`
    query GetAddressEthTransactions($address: [String]!, $limit: Int) {
  ethDeposits(query: {to_in: $address}, limit: $limit) {
    createdAt
    updatedAt
    ethHash
    extrinsicId
    status
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
  }
  ethWithdrawals(query: {from_in: $address}, limit: $limit) {
    createdAt
    updatedAt
    ethHash
    extrinsicId
    status
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
    eventInfo {
      source
      message
      destination
    }
  }
}
    `;
export const GetAddressEthWithdrawalsDocument = gql`
    query GetAddressEthWithdrawals($address: [String]!, $limit: Int) {
  ethWithdrawals(
    query: {from_in: $address}
    limit: $limit
    sortBy: CREATEDAT_DESC
  ) {
    createdAt
    updatedAt
    ethHash
    extrinsicId
    status
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
    eventInfo {
      source
      message
      destination
    }
  }
}
    `;
export const GetAddressXrpDepositsDocument = gql`
    query GetAddressXrpDeposits($address: [String]!, $limit: Int) {
  xrplDeposits(query: {to_in: $address}, limit: $limit) {
    createdAt
    updatedAt
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
}
    `;
export const GetAddressXrpTransactionsDocument = gql`
    query GetAddressXrpTransactions($address: [String]!, $limit: Int) {
  xrplDeposits(query: {to_in: $address}, limit: $limit) {
    createdAt
    updatedAt
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
  xrplWithdrawals(query: {from_in: $address}, limit: $limit) {
    createdAt
    updatedAt
    eventId
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
}
    `;
export const GetAddressXrpWithdrawalsDocument = gql`
    query GetAddressXrpWithdrawals($address: [String]!, $limit: Int) {
  xrplWithdrawals(query: {from_in: $address}, limit: $limit) {
    createdAt
    updatedAt
    eventId
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
}
    `;
export const GetEthTxByEthHashDocument = gql`
    query GetEthTxByEthHash($ethHash: String!) {
  ethDeposits(query: {ethHash: $ethHash}) {
    createdAt
    ethHash
    extrinsicId
    status
    updatedAt
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
  }
  ethWithdrawals(query: {ethHash: $ethHash}) {
    createdAt
    extrinsicId
    status
    ethHash
    updatedAt
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
    eventInfo {
      source
      message
      destination
    }
  }
}
    `;
export const GetEthTxByExtrinsicIdDocument = gql`
    query GetEthTxByExtrinsicId($extrinsicId: String!) {
  ethDeposits(query: {extrinsicId: $extrinsicId}) {
    createdAt
    ethHash
    extrinsicId
    status
    updatedAt
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
  }
  ethWithdrawals(query: {extrinsicId: $extrinsicId}) {
    createdAt
    extrinsicId
    status
    ethHash
    updatedAt
    ethValue {
      amount
      tokenAddress
    }
    erc20Value {
      amount
      tokenAddress
    }
    erc721Value {
      tokenIds
      tokenAddress
    }
    eventInfo {
      source
      message
      destination
    }
  }
}
    `;
export const GetXrpTxByExtrinsicIdDocument = gql`
    query GetXrpTxByExtrinsicId($extrinsicId: String!) {
  xrplDeposits(query: {extrinsicId: $extrinsicId}) {
    createdAt
    updatedAt
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
  xrplWithdrawals(query: {extrinsicId: $extrinsicId}) {
    createdAt
    updatedAt
    eventId
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
}
    `;
export const GetXrpTxByXrplHashDocument = gql`
    query GetXrpTxByXrplHash($xrplHash: String!) {
  xrplDeposits(query: {xrplHash: $xrplHash}) {
    createdAt
    updatedAt
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
  xrplWithdrawals(query: {xrplHash: $xrplHash}) {
    createdAt
    updatedAt
    eventId
    extrinsicId
    to
    from
    status
    xrplHash
    xrpValue {
      amount
      tokenName
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetAddressEthDeposits(variables: GetAddressEthDepositsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetAddressEthDepositsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAddressEthDepositsQuery>(GetAddressEthDepositsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAddressEthDeposits', 'query');
    },
    GetAddressEthTransactions(variables: GetAddressEthTransactionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetAddressEthTransactionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAddressEthTransactionsQuery>(GetAddressEthTransactionsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAddressEthTransactions', 'query');
    },
    GetAddressEthWithdrawals(variables: GetAddressEthWithdrawalsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetAddressEthWithdrawalsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAddressEthWithdrawalsQuery>(GetAddressEthWithdrawalsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAddressEthWithdrawals', 'query');
    },
    GetAddressXrpDeposits(variables: GetAddressXrpDepositsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetAddressXrpDepositsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAddressXrpDepositsQuery>(GetAddressXrpDepositsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAddressXrpDeposits', 'query');
    },
    GetAddressXrpTransactions(variables: GetAddressXrpTransactionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetAddressXrpTransactionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAddressXrpTransactionsQuery>(GetAddressXrpTransactionsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAddressXrpTransactions', 'query');
    },
    GetAddressXrpWithdrawals(variables: GetAddressXrpWithdrawalsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetAddressXrpWithdrawalsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAddressXrpWithdrawalsQuery>(GetAddressXrpWithdrawalsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAddressXrpWithdrawals', 'query');
    },
    GetEthTxByEthHash(variables: GetEthTxByEthHashQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetEthTxByEthHashQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetEthTxByEthHashQuery>(GetEthTxByEthHashDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetEthTxByEthHash', 'query');
    },
    GetEthTxByExtrinsicId(variables: GetEthTxByExtrinsicIdQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetEthTxByExtrinsicIdQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetEthTxByExtrinsicIdQuery>(GetEthTxByExtrinsicIdDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetEthTxByExtrinsicId', 'query');
    },
    GetXrpTxByExtrinsicId(variables: GetXrpTxByExtrinsicIdQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetXrpTxByExtrinsicIdQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetXrpTxByExtrinsicIdQuery>(GetXrpTxByExtrinsicIdDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetXrpTxByExtrinsicId', 'query');
    },
    GetXrpTxByXrplHash(variables: GetXrpTxByXrplHashQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetXrpTxByXrplHashQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetXrpTxByXrplHashQuery>(GetXrpTxByXrplHashDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetXrpTxByXrplHash', 'query');
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;