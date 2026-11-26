// Um pedido é considerado utilizado tanto quando o lançamento guarda
// fuel_request_id quanto quando há abastecimento físico posterior para a mesma
// viagem e carro. O pedido inicial também é atendido por lançamento retroativo,
// cuja data física pode anteceder o pedido. Extraordinários exigem lançamento
// posterior para que um abastecimento inicial não consuma o novo pedido.
export const requestUsedSql=(requestAlias='fr',fuelingAlias='used')=>`EXISTS (
 SELECT 1 FROM fueling ${fuelingAlias}
 WHERE ${fuelingAlias}.fuel_request_id=${requestAlias}.id
    OR (
      ${fuelingAlias}.trip_id=${requestAlias}.trip_id
      AND ${fuelingAlias}.vehicle_id=${requestAlias}.vehicle_id
      AND ${fuelingAlias}.liters>0
      AND (
        COALESCE(${requestAlias}.extraordinary,0)=0
        OR datetime(${fuelingAlias}.created_at)>=datetime(${requestAlias}.created_at)
      )
    )
)`;
export const requestUnusedSql=(requestAlias='fr',fuelingAlias='used')=>`NOT ${requestUsedSql(requestAlias,fuelingAlias)}`;
