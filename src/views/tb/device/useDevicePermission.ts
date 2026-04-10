import { Authority } from '/@/enums/authorityEnum';
import { usePermission } from '/@/hooks/web/usePermission';

export function useDevicePermission() {
  const { hasPermission } = usePermission();

  function canAddDevice(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canEditDevice(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canDeleteDevice(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canImportDevice(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canAssignDevice(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canUnassignDevice(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canSetDevicePublic(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canViewCustomerColumn(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canViewPublicColumn(): boolean {
    return hasPermission(Authority.TENANT_ADMIN);
  }

  function canUseCustomerApi(): boolean {
    return hasPermission(Authority.CUSTOMER_USER);
  }

  function shouldShowAssignToPublic(record: Recordable): boolean {
    return canSetDevicePublic() && !!!record.customerTitle;
  }

  function shouldShowAssignToCustomer(record: Recordable): boolean {
    return canAssignDevice() && !!!record.customerTitle;
  }

  function shouldShowUnassignFromCustomer(record: Recordable): boolean {
    return canUnassignDevice() && !!record.customerTitle;
  }

  function shouldShowDelete(record: Recordable): boolean {
    return canDeleteDevice();
  }

  function getColumnVisibility(): Record<string, boolean> {
    return {
      customer: canViewCustomerColumn(),
      public: canViewPublicColumn(),
    };
  }

  function getActionVisibility(record: Recordable): Record<string, boolean> {
    return {
      assignToPublic: shouldShowAssignToPublic(record),
      assignToCustomer: shouldShowAssignToCustomer(record),
      unassignFromCustomer: shouldShowUnassignFromCustomer(record),
      delete: shouldShowDelete(record),
    };
  }

  return {
    canAddDevice,
    canEditDevice,
    canDeleteDevice,
    canImportDevice,
    canAssignDevice,
    canUnassignDevice,
    canSetDevicePublic,
    canViewCustomerColumn,
    canViewPublicColumn,
    canUseCustomerApi,
    shouldShowAssignToPublic,
    shouldShowAssignToCustomer,
    shouldShowUnassignFromCustomer,
    shouldShowDelete,
    getColumnVisibility,
    getActionVisibility,
  };
}

export type DevicePermission = ReturnType<typeof useDevicePermission>;
