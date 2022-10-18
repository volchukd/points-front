create user mak with password '123qwe';
create database mayak owner mak encoding 'UTF8' lc_collate 'ru_RU.UTF-8' LC_CTYPE 'ru_RU.UTF-8' template template0;
\c mayak
create extension if not exists "uuid-ossp";
